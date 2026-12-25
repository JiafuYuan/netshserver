using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.Extensions.Logging;
using Volo.Abp;
using Yi.Abp.Domain.Shared.Consts;

namespace Yi.Abp.Domain.Managers
{
    public class NetshPortProxyExecutor : INetshPortProxyExecutor
    {
        private static readonly Regex SafeHostRegex = new(@"^[a-zA-Z0-9\.\-\:\*]+$", RegexOptions.Compiled);
        private static readonly Regex SectionHeaderRegex = new(@"ipv(4|6).*ipv(4|6)", RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private readonly ILogger<NetshPortProxyExecutor> _logger;

        public NetshPortProxyExecutor(ILogger<NetshPortProxyExecutor> logger)
        {
            _logger = logger;
        }

        public string BuildAddCommand(string proxyType, string listenAddress, int listenPort, string connectAddress, int connectPort)
        {
            var type = PortProxyTypeConsts.Normalize(proxyType);
            return $"netsh interface portproxy add {type} listenaddress={listenAddress.Trim()} listenport={listenPort} connectaddress={connectAddress.Trim()} connectport={connectPort}";
        }

        public string BuildDeleteCommand(string proxyType, string listenAddress, int listenPort)
        {
            var type = PortProxyTypeConsts.Normalize(proxyType);
            return $"netsh interface portproxy delete {type} listenaddress={listenAddress.Trim()} listenport={listenPort}";
        }

        public string BuildShowCommand(string? proxyType = null)
        {
            if (string.IsNullOrWhiteSpace(proxyType) || proxyType.Equals("all", StringComparison.OrdinalIgnoreCase))
            {
                return "netsh interface portproxy show all";
            }

            var type = PortProxyTypeConsts.Normalize(proxyType);
            return $"netsh interface portproxy show {type}";
        }

        public void ValidateRuleParameters(string proxyType, string listenAddress, int listenPort, string connectAddress, int connectPort)
        {
            ValidateListenParameters(proxyType, listenAddress, listenPort);

            var cleanConnect = (connectAddress ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(cleanConnect) || cleanConnect == "*" || !SafeHostRegex.IsMatch(cleanConnect))
            {
                throw new UserFriendlyException($"目标连接地址格式无效：{connectAddress}");
            }

            if (connectPort < 1 || connectPort > 65535)
            {
                throw new UserFriendlyException($"目标连接端口必须在 1 ~ 65535 之间：{connectPort}");
            }
        }

        public void ValidateListenParameters(string proxyType, string listenAddress, int listenPort)
        {
            var type = PortProxyTypeConsts.Normalize(proxyType);
            var cleanListen = (listenAddress ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(cleanListen) || !SafeHostRegex.IsMatch(cleanListen))
            {
                throw new UserFriendlyException($"监听地址格式无效：{listenAddress}");
            }

            if (cleanListen != "*" && !IPAddress.TryParse(cleanListen, out _))
            {
                // 允许主机名或合法 IP，但不允许空格/特殊字符（已由 SafeHostRegex 限制）
                if (cleanListen.Contains(".."))
                {
                    throw new UserFriendlyException($"监听地址格式无效：{listenAddress}");
                }
            }

            if (type.StartsWith("v4", StringComparison.OrdinalIgnoreCase) &&
                IPAddress.TryParse(cleanListen, out var listenIp) &&
                listenIp.AddressFamily == AddressFamily.InterNetworkV6)
            {
                throw new UserFriendlyException($"转发类型 {type} 的监听地址应为 IPv4 地址（或 0.0.0.0 / *）");
            }

            if (listenPort < 1 || listenPort > 65535)
            {
                throw new UserFriendlyException($"监听端口必须在 1 ~ 65535 之间：{listenPort}");
            }
        }

        public string NormalizeListenKey(string proxyType, string listenAddress, int listenPort)
        {
            var type = PortProxyTypeConsts.Normalize(proxyType);
            var addr = (listenAddress ?? string.Empty).Trim().ToLowerInvariant();
            if (type.StartsWith("v4", StringComparison.OrdinalIgnoreCase) && (addr == "0.0.0.0" || addr == "*"))
            {
                addr = "*";
            }
            else if (type.StartsWith("v6", StringComparison.OrdinalIgnoreCase) && (addr == "::" || addr == "*"))
            {
                addr = "*";
            }

            return $"{type}|{addr}|{listenPort}";
        }

        public async Task<SystemPortProxyQueryResult> ShowAsync(string? proxyType = null, CancellationToken cancellationToken = default)
        {
            var scope = string.IsNullOrWhiteSpace(proxyType) || proxyType.Equals("all", StringComparison.OrdinalIgnoreCase)
                ? "all"
                : PortProxyTypeConsts.Normalize(proxyType);

            var args = new[] { "interface", "portproxy", "show", scope };
            var exec = await RunNetshAsync(args, cancellationToken);

            var result = new SystemPortProxyQueryResult
            {
                Command = exec.Command,
                IsSuccess = exec.IsSuccess,
                ExitCode = exec.ExitCode,
                RawOutput = exec.Output,
                ErrorMessage = exec.ErrorMessage
            };

            if (exec.IsSuccess && !string.IsNullOrWhiteSpace(exec.Output))
            {
                result.Entries = ParseShowOutput(exec.Output, scope == "all" ? null : scope);
            }

            return result;
        }

        public async Task<NetshCommandResult> AddAsync(
            string proxyType,
            string listenAddress,
            int listenPort,
            string connectAddress,
            int connectPort,
            CancellationToken cancellationToken = default)
        {
            ValidateRuleParameters(proxyType, listenAddress, listenPort, connectAddress, connectPort);
            var type = PortProxyTypeConsts.Normalize(proxyType);
            var cleanListen = listenAddress.Trim();
            var cleanConnect = connectAddress.Trim();

            // netsh add 接受 0.0.0.0，如果用户输入 * 则转换为 0.0.0.0 或 ::
            if (cleanListen == "*")
            {
                cleanListen = type.StartsWith("v6", StringComparison.OrdinalIgnoreCase) ? "::" : "0.0.0.0";
            }

            var args = new[]
            {
                "interface",
                "portproxy",
                "add",
                type,
                $"listenaddress={cleanListen}",
                $"listenport={listenPort}",
                $"connectaddress={cleanConnect}",
                $"connectport={connectPort}"
            };

            return await RunNetshAsync(args, cancellationToken);
        }

        public async Task<NetshCommandResult> DeleteAsync(
            string proxyType,
            string listenAddress,
            int listenPort,
            CancellationToken cancellationToken = default)
        {
            ValidateListenParameters(proxyType, listenAddress, listenPort);
            var type = PortProxyTypeConsts.Normalize(proxyType);
            var cleanListen = listenAddress.Trim();

            if (cleanListen == "*")
            {
                cleanListen = type.StartsWith("v6", StringComparison.OrdinalIgnoreCase) ? "::" : "0.0.0.0";
            }

            var args = new[]
            {
                "interface",
                "portproxy",
                "delete",
                type,
                $"listenaddress={cleanListen}",
                $"listenport={listenPort}"
            };

            return await RunNetshAsync(args, cancellationToken);
        }

        public async Task<HostEnvironmentInfo> GetHostEnvironmentInfoAsync(CancellationToken cancellationToken = default)
        {
            var isWindows = RuntimeInformation.IsOSPlatform(OSPlatform.Windows);
            var info = new HostEnvironmentInfo
            {
                MachineName = Environment.MachineName,
                OsDescription = RuntimeInformation.OSDescription,
                IsWindows = isWindows,
                IsAdministrator = CheckIsAdministrator(),
                IpHelperServiceStatus = isWindows ? await CheckIpHelperServiceStatusAsync(cancellationToken) : "N/A",
                LocalAddresses = GetLocalNetworkAddresses()
            };

            return info;
        }

        public async Task<ConnectivityCheckResult> TestConnectivityAsync(
            string host,
            int port,
            int timeoutMs = 3000,
            CancellationToken cancellationToken = default)
        {
            var cleanHost = (host ?? string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(cleanHost) || !SafeHostRegex.IsMatch(cleanHost))
            {
                throw new UserFriendlyException($"目标地址无效：{host}");
            }
            if (port < 1 || port > 65535)
            {
                throw new UserFriendlyException($"目标端口无效：{port}");
            }

            var sw = Stopwatch.StartNew();
            using var tcpClient = new TcpClient();
            using var cts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
            cts.CancelAfter(Math.Clamp(timeoutMs, 500, 10000));

            try
            {
                await tcpClient.ConnectAsync(cleanHost, port, cts.Token);
                sw.Stop();
                return new ConnectivityCheckResult
                {
                    Host = cleanHost,
                    Port = port,
                    IsReachable = true,
                    ElapsedMs = sw.ElapsedMilliseconds,
                    Message = $"TCP 连接成功，耗时 {sw.ElapsedMilliseconds} ms"
                };
            }
            catch (OperationCanceledException)
            {
                sw.Stop();
                return new ConnectivityCheckResult
                {
                    Host = cleanHost,
                    Port = port,
                    IsReachable = false,
                    ElapsedMs = sw.ElapsedMilliseconds,
                    Message = $"连接超时（>{timeoutMs} ms），目标不可达或被防火墙拦截"
                };
            }
            catch (Exception ex)
            {
                sw.Stop();
                return new ConnectivityCheckResult
                {
                    Host = cleanHost,
                    Port = port,
                    IsReachable = false,
                    ElapsedMs = sw.ElapsedMilliseconds,
                    Message = $"连接失败：{ex.Message}"
                };
            }
        }

        private async Task<NetshCommandResult> RunNetshAsync(string[] arguments, CancellationToken cancellationToken)
        {
            var commandText = "netsh " + string.Join(" ", arguments);

            if (!RuntimeInformation.IsOSPlatform(OSPlatform.Windows))
            {
                return new NetshCommandResult
                {
                    Command = commandText,
                    IsSuccess = false,
                    ExitCode = -1,
                    ErrorMessage = "当前运行环境不是 Windows 系统，无法执行 netsh interface portproxy 命令。"
                };
            }

            var consoleEncoding = GetWindowsConsoleEncoding();
            var startInfo = new ProcessStartInfo
            {
                FileName = "netsh.exe",
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
                StandardOutputEncoding = consoleEncoding,
                StandardErrorEncoding = consoleEncoding
            };

            foreach (var arg in arguments)
            {
                startInfo.ArgumentList.Add(arg);
            }

            try
            {
                using var process = new Process { StartInfo = startInfo };
                process.Start();

                var outputTask = process.StandardOutput.ReadToEndAsync(cancellationToken);
                var errorTask = process.StandardError.ReadToEndAsync(cancellationToken);

                using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                timeoutCts.CancelAfter(TimeSpan.FromSeconds(15));

                await process.WaitForExitAsync(timeoutCts.Token);

                var stdout = (await outputTask).Trim();
                var stderr = (await errorTask).Trim();
                var exitCode = process.ExitCode;
                var isSuccess = exitCode == 0;

                var errMsg = stderr;
                if (!isSuccess && string.IsNullOrWhiteSpace(errMsg))
                {
                    errMsg = stdout;
                }

                if (!isSuccess && !CheckIsAdministrator())
                {
                    errMsg = string.IsNullOrWhiteSpace(errMsg)
                        ? "命令执行失败：当前服务端进程未以管理员身份运行，修改 Windows netsh 端口转发需要管理员权限。"
                        : $"{errMsg}（提示：当前服务端进程未以管理员身份运行，请以管理员权限启动服务端）";
                }

                _logger.LogInformation("Executed [{Command}] ExitCode={ExitCode}", commandText, exitCode);

                return new NetshCommandResult
                {
                    Command = commandText,
                    IsSuccess = isSuccess,
                    ExitCode = exitCode,
                    Output = stdout,
                    ErrorMessage = isSuccess ? string.Empty : errMsg
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to execute [{Command}]", commandText);
                return new NetshCommandResult
                {
                    Command = commandText,
                    IsSuccess = false,
                    ExitCode = -1,
                    ErrorMessage = $"执行 netsh 命令异常：{ex.Message}"
                };
            }
        }

        private static List<SystemPortProxyEntry> ParseShowOutput(string rawOutput, string? defaultProxyType)
        {
            var entries = new List<SystemPortProxyEntry>();
            var currentType = defaultProxyType ?? PortProxyTypeConsts.V4ToV4;

            var lines = rawOutput.Split(new[] { "\r\n", "\n" }, StringSplitOptions.RemoveEmptyEntries);
            foreach (var rawLine in lines)
            {
                var line = rawLine.Trim();
                if (string.IsNullOrWhiteSpace(line))
                {
                    continue;
                }

                // 检测段头，如 "侦听 ipv4: 连接到 ipv4:" 或 "Listen on ipv4: Connect to ipv4:"
                var headerMatch = SectionHeaderRegex.Match(line);
                if (headerMatch.Success)
                {
                    currentType = $"v{headerMatch.Groups[1].Value}tov{headerMatch.Groups[2].Value}";
                    continue;
                }

                // 忽略分隔线
                if (line.StartsWith("---"))
                {
                    continue;
                }

                var parts = Regex.Split(line, @"\s+");
                if (parts.Length >= 4 &&
                    int.TryParse(parts[1], out var listenPort) &&
                    int.TryParse(parts[3], out var connectPort) &&
                    listenPort is >= 1 and <= 65535 &&
                    connectPort is >= 1 and <= 65535)
                {
                    entries.Add(new SystemPortProxyEntry
                    {
                        ProxyType = currentType,
                        ListenAddress = parts[0],
                        ListenPort = listenPort,
                        ConnectAddress = parts[2],
                        ConnectPort = connectPort
                    });
                }
            }

            return entries;
        }

        private static Encoding GetWindowsConsoleEncoding()
        {
            try
            {
                Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
                return Encoding.GetEncoding(CultureInfo.CurrentCulture.TextInfo.OEMCodePage);
            }
            catch
            {
                return Encoding.UTF8;
            }
        }

        private static bool CheckIsAdministrator()
        {
            if (!RuntimeInformation.IsOSPlatform(OSPlatform.Windows))
            {
                return false;
            }

            try
            {
                using var identity = WindowsIdentity.GetCurrent();
                var principal = new WindowsPrincipal(identity);
                return principal.IsInRole(WindowsBuiltInRole.Administrator);
            }
            catch
            {
                return false;
            }
        }

        private async Task<string> CheckIpHelperServiceStatusAsync(CancellationToken cancellationToken)
        {
            try
            {
                var startInfo = new ProcessStartInfo
                {
                    FileName = "sc.exe",
                    Arguments = "query iphlpsvc",
                    UseShellExecute = false,
                    RedirectStandardOutput = true,
                    RedirectStandardError = true,
                    CreateNoWindow = true,
                    StandardOutputEncoding = GetWindowsConsoleEncoding()
                };

                using var process = new Process { StartInfo = startInfo };
                process.Start();
                var output = await process.StandardOutput.ReadToEndAsync(cancellationToken);
                await process.WaitForExitAsync(cancellationToken);

                if (output.Contains("RUNNING", StringComparison.OrdinalIgnoreCase))
                {
                    return "Running";
                }
                if (output.Contains("STOPPED", StringComparison.OrdinalIgnoreCase))
                {
                    return "Stopped";
                }
                return "Unknown";
            }
            catch
            {
                return "Unknown";
            }
        }

        private static List<LocalNetworkAddressInfo> GetLocalNetworkAddresses()
        {
            var list = new List<LocalNetworkAddressInfo>
            {
                new()
                {
                    InterfaceName = "全部 IPv4 接口 (0.0.0.0)",
                    Address = "0.0.0.0",
                    AddressFamily = "IPv4"
                }
            };

            try
            {
                foreach (var ni in NetworkInterface.GetAllNetworkInterfaces())
                {
                    if (ni.OperationalStatus != OperationalStatus.Up ||
                        ni.NetworkInterfaceType == NetworkInterfaceType.Loopback)
                    {
                        continue;
                    }

                    foreach (var ua in ni.GetIPProperties().UnicastAddresses)
                    {
                        if (ua.Address.AddressFamily == AddressFamily.InterNetwork)
                        {
                            list.Add(new LocalNetworkAddressInfo
                            {
                                InterfaceName = ni.Name,
                                Address = ua.Address.ToString(),
                                AddressFamily = "IPv4"
                            });
                        }
                        else if (ua.Address.AddressFamily == AddressFamily.InterNetworkV6 && !ua.Address.IsIPv6LinkLocal)
                        {
                            list.Add(new LocalNetworkAddressInfo
                            {
                                InterfaceName = ni.Name,
                                Address = ua.Address.ToString(),
                                AddressFamily = "IPv6"
                            });
                        }
                    }
                }
            }
            catch
            {
            }

            list.Add(new LocalNetworkAddressInfo
            {
                InterfaceName = "本机回环 (127.0.0.1)",
                Address = "127.0.0.1",
                AddressFamily = "IPv4"
            });

            return list;
        }
    }
}
