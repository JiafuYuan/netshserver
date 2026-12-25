using Hangfire;
using Microsoft.Extensions.Options;
using System.Diagnostics;
using System.Runtime.InteropServices;
using Volo.Abp.BackgroundWorkers.Hangfire;
using Yi.Framework.Rbac.Domain.Shared.Options;
using Yi.Framework.SqlSugarCore.Abstractions;

namespace Yi.Abp.Web.Jobs.rbac
{
    public class BackupDataBaseJob: HangfireBackgroundWorkerBase
    {
        private ISqlSugarDbContext _dbContext;
        private IOptions<RbacOptions> _options;
        private readonly IConfiguration _configuration;
        public BackupDataBaseJob(IConfiguration configuration,ISqlSugarDbContext dbContext, IOptions<RbacOptions> options)
        {
            _configuration = configuration;
            _options = options;
            _dbContext = dbContext;
            
            RecurringJobId = "数据库备份";
            //每天00点与24点进行备份
            CronExpression = _configuration["RbacOptions:CronExpression"].ToString();
            //CronExpression = "0 0/2 * * * ? ";
            //CronExpression = Cron.Minutely();
            //CronExpression = "0 0 0,12 * * ? ";
        }

        public override Task DoWorkAsync(CancellationToken cancellationToken = new CancellationToken())
        {
            //if (_options.Value.EnableDataBaseBackup)
            //{
            //    var logger = LoggerFactory.CreateLogger<BackupDataBaseJob>();
            //    logger.LogWarning("正在进行数据库备份");
            //    _dbContext.BackupDataBase();
            //    logger.LogWarning("数据库备份已完成");
            //}
            var scriptFileName = _configuration["RbacOptions:ScriptFileName"];

            if (RuntimeInformation.IsOSPlatform(OSPlatform.Windows))
            {
                Task.Run(() => ExecuteBatFile(scriptFileName));
            }
            else
            {
                Task.Run(() => ExecuteShellFile(scriptFileName));
            }
            return Task.CompletedTask;
        }

        public async Task ExecuteBatFile(string batFilePath)
        {
            var processInfo = new ProcessStartInfo
            {
                FileName = batFilePath,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
                WorkingDirectory = Path.GetDirectoryName(batFilePath)
            };

            using (var process = new Process { StartInfo = processInfo })
            {
                process.Start();
                string output = await process.StandardOutput.ReadToEndAsync();
                string error = await process.StandardError.ReadToEndAsync();
                await process.WaitForExitAsync();

                if (process.ExitCode != 0)
                {
                    throw new AbpException($"错误: {error}");
                }
            }
        }

        public async Task ExecuteShellFile(string shFilePath)
        {
            var processInfo = new ProcessStartInfo
            {
                FileName = "/bin/bash", // 指定 Bash 解释器
                Arguments = $"\"{shFilePath}\"", // 传递脚本路径（处理含空格的路径）
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
                WorkingDirectory = Path.GetDirectoryName(shFilePath)
            };

            using (var process = new Process { StartInfo = processInfo })
            {
                process.Start();
                string output = await process.StandardOutput.ReadToEndAsync();
                string error = await process.StandardError.ReadToEndAsync();
                await process.WaitForExitAsync();

                if (process.ExitCode != 0)
                {
                    throw new AbpException($"错误: {error}");
                }
            }
        }
    }
}
