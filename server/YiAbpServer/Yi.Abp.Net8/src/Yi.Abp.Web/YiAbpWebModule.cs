using Hangfire;
using Hangfire.MemoryStorage;
using Hangfire.Redis.StackExchange;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using StackExchange.Redis;
using System.Globalization;
using System.Text;
using System.Text.Json.Serialization;
using System.Text.Json.Serialization.Metadata;
using System.Threading.RateLimiting;
using Volo.Abp.AspNetCore.Auditing;
using Volo.Abp.AspNetCore.Authentication.JwtBearer;
using Volo.Abp.AspNetCore.ExceptionHandling;
using Volo.Abp.AspNetCore.MultiTenancy;
using Volo.Abp.AspNetCore.Mvc;
using Volo.Abp.AspNetCore.Mvc.AntiForgery;
using Volo.Abp.AspNetCore.Serilog;
using Volo.Abp.Auditing;
using Volo.Abp.Autofac;
using Volo.Abp.BackgroundWorkers;
using Volo.Abp.Caching;
using Volo.Abp.IO;
using Volo.Abp.MultiTenancy;
using Volo.Abp.Swashbuckle;
using Yi.Abp.Application;
using Yi.Abp.SqlsugarCore;
using Yi.Framework.AspNetCore;
using Yi.Framework.AspNetCore.Authentication.OAuth;
using Yi.Framework.AspNetCore.Microsoft.AspNetCore.Builder;
using Yi.Framework.AspNetCore.Microsoft.Extensions.DependencyInjection;
using Yi.Framework.BackgroundWorkers.Hangfire;
using Yi.Framework.Core.AppFolders;
using Yi.Framework.Core.Json;
using Yi.Framework.Rbac.Application;
using Yi.Framework.Rbac.Domain.Authorization;
using Yi.Framework.Rbac.Domain.Shared.Consts;
using Yi.Framework.Rbac.Domain.Shared.Options;
using Yi.Framework.TenantManagement.Application;

namespace Yi.Abp.Web
{
    [DependsOn(
        typeof(YiAbpSqlSugarCoreModule),
        typeof(YiAbpApplicationModule),
        typeof(AbpAspNetCoreMultiTenancyModule),
        typeof(AbpAspNetCoreMvcModule),
        typeof(AbpSwashbuckleModule),
        typeof(AbpAspNetCoreSerilogModule),
        typeof(AbpAuditingModule),
        typeof(AbpAspNetCoreAuthenticationJwtBearerModule),
        typeof(YiFrameworkAspNetCoreModule),
        typeof(YiFrameworkAspNetCoreAuthenticationOAuthModule),
        typeof(YiFrameworkBackgroundWorkersHangfireModule),
        typeof(AbpAutofacModule)
    )]
    public class YiAbpWebModule : AbpModule
    {
        private const string DefaultCorsPolicyName = "Default";

        public override void PreConfigureServices(ServiceConfigurationContext context)
        {
            PreConfigure<AbpAspNetCoreMvcOptions>(options =>
            {
                options.ConventionalControllers.Create(typeof(YiAbpApplicationModule).Assembly,
                    opt => opt.RemoteServiceName = "default");
                options.ConventionalControllers.Create(typeof(YiFrameworkRbacApplicationModule).Assembly,
                    opt => opt.RemoteServiceName = "rbac");
                options.ConventionalControllers.Create(typeof(YiFrameworkTenantManagementApplicationModule).Assembly,
                    opt => opt.RemoteServiceName = "tenant-management");
                options.ConventionalControllers.Create(typeof(YiAbpWebModule).Assembly,
                    opt => opt.RemoteServiceName = "web");
                options.ConventionalControllers.ConventionalControllerSettings.ForEach(x => x.RootPath = "api/app");
            });
        }

        public override Task ConfigureServicesAsync(ServiceConfigurationContext context)
        {
            var configuration = context.Services.GetConfiguration();
            var host = context.Services.GetHostingEnvironment();
            var service = context.Services;

            // 注册系统代码页编码（用于解析 Windows 中文环境下 netsh 输出）
            Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);

            if (host.IsDevelopment())
            {
                Configure<AbpBackgroundWorkerOptions>(options =>
                {
                    options.IsEnabled = false;
                });
            }

            Configure<AbpAuditingOptions>(options =>
            {
                options.IsEnabled = false;
            });

            Configure<AbpAspNetCoreAuditingOptions>(options =>
            {
                options.IgnoredUrls.Add("/api/app/file/");
                options.IgnoredUrls.Add("/hangfire");
            });

            Configure<AbpExceptionHandlingOptions>(options =>
            {
                options.SendExceptionsDetailsToClients = true;
            });

            Configure<JsonOptions>(options =>
            {
                options.JsonSerializerOptions.TypeInfoResolver = new DefaultJsonTypeInfoResolver();
                options.JsonSerializerOptions.Converters.Add(new DatetimeJsonConverter());
                options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
            });

            Configure<AbpDistributedCacheOptions>(cacheOptions =>
            {
                cacheOptions.GlobalCacheEntryOptions.SlidingExpiration = null;
                cacheOptions.KeyPrefix = "Netsh:";
            });

            Configure<AbpAntiForgeryOptions>(options => { options.AutoValidate = false; });

            context.Services.AddYiSwaggerGen<YiAbpWebModule>(options =>
            {
                options.SwaggerDoc("default",
                    new OpenApiInfo
                    {
                        Title = "Netsh PortProxy Manager API",
                        Version = "v1",
                        Description = "Windows Netsh 端口转发 Web 管理服务"
                    });
            });

            context.Services.AddCors(options =>
            {
                options.AddPolicy(DefaultCorsPolicyName, builder =>
                {
                    builder
                        .WithOrigins(
                            configuration["App:CorsOrigins"]!
                                .Split(";", StringSplitOptions.RemoveEmptyEntries)
                                .Select(o => o.RemovePostFix("/"))
                                .ToArray()
                        )
                        .WithAbpExposedHeaders()
                        .SetIsOriginAllowedToAllowWildcardSubdomains()
                        .AllowAnyHeader()
                        .AllowAnyMethod()
                        .AllowCredentials();
                });
            });

            Configure<AbpTenantResolveOptions>(options =>
            {
                options.TenantResolvers.Clear();
                options.TenantResolvers.Add(new HeaderTenantResolveContributor());
            });

            var redisConfiguration = configuration["Redis:Configuration"];
            context.Services.AddHangfire(config =>
            {
                var redisEnabled = configuration.GetSection("Redis").GetValue<bool>("IsEnabled");
                if (redisEnabled)
                {
                    var jobDb = configuration.GetSection("Redis").GetValue<int>("JobDb");
                    config.UseRedisStorage(
                        ConnectionMultiplexer.Connect(redisConfiguration),
                        new RedisStorageOptions()
                        {
                            Db = jobDb,
                            InvisibilityTimeout = TimeSpan.FromHours(1),
                            Prefix = "Netsh:HangfireJob:"
                        }).WithJobExpirationTimeout(TimeSpan.FromHours(1));
                }
                else
                {
                    config.UseMemoryStorage();
                }
            });

            service.AddRateLimiter(_ =>
            {
                _.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
                _.OnRejected = (ctx, _) =>
                {
                    if (ctx.Lease.TryGetMetadata(MetadataName.RetryAfter, out var retryAfter))
                    {
                        ctx.HttpContext.Response.Headers.RetryAfter =
                            ((int)retryAfter.TotalSeconds).ToString(NumberFormatInfo.InvariantInfo);
                    }

                    ctx.HttpContext.Response.StatusCode = StatusCodes.Status429TooManyRequests;
                    ctx.HttpContext.Response.WriteAsync("Too many requests. Please try again later.");
                    return new ValueTask();
                };

                _.GlobalLimiter = PartitionedRateLimiter.CreateChained(
                    PartitionedRateLimiter.Create<HttpContext, string>(httpContext =>
                    {
                        var userAgent = httpContext.Request.Headers.UserAgent.ToString();
                        return RateLimitPartition.GetSlidingWindowLimiter(userAgent, _ =>
                            new SlidingWindowRateLimiterOptions
                            {
                                PermitLimit = 1000,
                                Window = TimeSpan.FromSeconds(60),
                                SegmentsPerWindow = 6,
                                QueueProcessingOrder = QueueProcessingOrder.OldestFirst
                            });
                    }));
            });

            var jwtOptions = configuration.GetSection(nameof(JwtOptions)).Get<JwtOptions>();
            var refreshJwtOptions = configuration.GetSection(nameof(RefreshJwtOptions)).Get<RefreshJwtOptions>();

            context.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ClockSkew = TimeSpan.Zero,
                        ValidateIssuerSigningKey = true,
                        ValidIssuer = jwtOptions.Issuer,
                        ValidAudience = jwtOptions.Audience,
                        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtOptions.SecurityKey))
                    };
                    options.Events = new JwtBearerEvents
                    {
                        OnMessageReceived = ctx =>
                        {
                            var accessToken = ctx.Request.Query["access_token"];
                            if (!string.IsNullOrEmpty(accessToken))
                            {
                                ctx.Token = accessToken;
                            }
                            else if (ctx.Request.Cookies.TryGetValue("Token", out var cookiesToken))
                            {
                                ctx.Token = cookiesToken;
                            }
                            return Task.CompletedTask;
                        }
                    };
                })
                .AddJwtBearer(TokenTypeConst.Refresh, options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ClockSkew = TimeSpan.Zero,
                        ValidateIssuerSigningKey = true,
                        ValidIssuer = refreshJwtOptions.Issuer,
                        ValidAudience = refreshJwtOptions.Audience,
                        IssuerSigningKey =
                            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(refreshJwtOptions.SecurityKey))
                    };
                    options.Events = new JwtBearerEvents
                    {
                        OnMessageReceived = ctx =>
                        {
                            var refreshTokenHeader = ctx.Request.Headers["refresh_token"];
                            if (!string.IsNullOrEmpty(refreshTokenHeader))
                            {
                                ctx.Token = refreshTokenHeader;
                                return Task.CompletedTask;
                            }

                            var refreshToken = ctx.Request.Query["refresh_token"];
                            if (!string.IsNullOrEmpty(refreshToken))
                            {
                                ctx.Token = refreshToken;
                            }
                            return Task.CompletedTask;
                        }
                    };
                });

            context.Services.AddAuthorization();

            context.Services.AddSingleton<IContentTypeProvider, FileExtensionContentTypeProvider>();
            service.AddHealthChecks();

            Configure<AbpEndpointRouterOptions>(options =>
            {
                options.EndpointConfigureActions.Add(endpointContext =>
                {
                    endpointContext.Endpoints.MapFallbackToFile(configuration["App:WebIndex"] ?? "index.html");
                });
            });

            return Task.CompletedTask;
        }

        public override Task OnApplicationInitializationAsync(ApplicationInitializationContext context)
        {
            var env = context.GetEnvironment();
            var app = context.GetApplicationBuilder();

            app.UseRouting();
            app.UseHealthChecks("/health");
            app.UseCors(DefaultCorsPolicyName);

            if (!env.IsDevelopment())
            {
                app.UseRateLimiter();
            }

            app.UseRefreshToken();
            app.UseAuthentication();
            app.UseMultiTenancy();
            app.UseYiSwagger();
            app.UseApiInfoHandling();

            app.UseStaticFiles(new StaticFileOptions
            {
                ContentTypeProvider = new FileExtensionContentTypeProvider
                {
                    Mappings =
                    {
                        [".wxss"] = "text/css"
                    }
                }
            });
            app.UseDefaultFiles();

            app.UseUnitOfWork();
            app.UseAuthorization();
            app.UseAuditing();
            app.UseAbpSerilogEnrichers();

            app.UseAbpHangfireDashboard("/hangfire",
                options =>
                {
                    options.AsyncAuthorization = new[] { new YiTokenAuthorizationFilter(app.ApplicationServices) };
                });

            SetAppFolders(context);
            app.UseConfiguredEndpoints();
            return Task.CompletedTask;
        }

        private void SetAppFolders(ApplicationInitializationContext context)
        {
            var serviceProvider = context.ServiceProvider;
            var appFolders = serviceProvider.GetRequiredService<IAppFolders>();
            var server = context.GetEnvironment().WebRootPath ?? Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");
            appFolders.ImagesFolder = Path.Combine(server, "server", "files", "Common", "Images");
            appFolders.TemplateFolder = Path.Combine(server, "server", "files", "Template");
            appFolders.TempFileDownloadFolder = Path.Combine(server, "server", "files", "Temp", "Downloads");
            appFolders.TempFileUploadFolder = Path.Combine(server, "server", "files", "Temp", "Uploads");
            appFolders.ResourceFileFolder = Path.Combine(server, "server", "files", "ResourceFiles");
            appFolders.FileRecordFullFolder = Path.Combine(server, "server", "files", "FileRecord");
            appFolders.FileRecordFolder = "/server/files/FileRecord/";

            CreateIfNotExists(appFolders.ImagesFolder);
            CreateIfNotExists(appFolders.TemplateFolder);
            CreateIfNotExists(appFolders.TempFileDownloadFolder);
            CreateIfNotExists(appFolders.TempFileUploadFolder);
            CreateIfNotExists(appFolders.ResourceFileFolder);
            CreateIfNotExists(appFolders.FileRecordFullFolder);
        }

        private static void CreateIfNotExists(string path)
        {
            try
            {
                DirectoryHelper.CreateIfNotExists(path);
            }
            catch
            {
            }
        }
    }
}
