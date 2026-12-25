using Volo.Abp.DependencyInjection;

namespace Yi.Abp.Domain.Managers
{
    public class NetshCommandResult
    {
        public string Command { get; set; } = string.Empty;
        public bool IsSuccess { get; set; }
        public int ExitCode { get; set; }
        public string Output { get; set; } = string.Empty;
        public string ErrorMessage { get; set; } = string.Empty;
    }

    public class SystemPortProxyEntry
    {
        public string ProxyType { get; set; } = "v4tov4";
        public string ListenAddress { get; set; } = string.Empty;
        public int ListenPort { get; set; }
        public string ConnectAddress { get; set; } = string.Empty;
        public int ConnectPort { get; set; }
    }

    public class SystemPortProxyQueryResult
    {
        public string Command { get; set; } = string.Empty;
        public bool IsSuccess { get; set; }
        public int ExitCode { get; set; }
        public string RawOutput { get; set; } = string.Empty;
        public string ErrorMessage { get; set; } = string.Empty;
        public List<SystemPortProxyEntry> Entries { get; set; } = new();
    }

    public class LocalNetworkAddressInfo
    {
        public string InterfaceName { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public string AddressFamily { get; set; } = string.Empty;
    }

    public class HostEnvironmentInfo
    {
        public string MachineName { get; set; } = string.Empty;
        public string OsDescription { get; set; } = string.Empty;
        public bool IsWindows { get; set; }
        public bool IsAdministrator { get; set; }
        public string IpHelperServiceStatus { get; set; } = "Unknown";
        public List<LocalNetworkAddressInfo> LocalAddresses { get; set; } = new();
    }

    public class ConnectivityCheckResult
    {
        public string Host { get; set; } = string.Empty;
        public int Port { get; set; }
        public bool IsReachable { get; set; }
        public long ElapsedMs { get; set; }
        public string Message { get; set; } = string.Empty;
    }

    public interface INetshPortProxyExecutor : ITransientDependency
    {
        string BuildAddCommand(string proxyType, string listenAddress, int listenPort, string connectAddress, int connectPort);
        string BuildDeleteCommand(string proxyType, string listenAddress, int listenPort);
        string BuildShowCommand(string? proxyType = null);
        void ValidateRuleParameters(string proxyType, string listenAddress, int listenPort, string connectAddress, int connectPort);
        void ValidateListenParameters(string proxyType, string listenAddress, int listenPort);
        string NormalizeListenKey(string proxyType, string listenAddress, int listenPort);
        Task<SystemPortProxyQueryResult> ShowAsync(string? proxyType = null, CancellationToken cancellationToken = default);
        Task<NetshCommandResult> AddAsync(string proxyType, string listenAddress, int listenPort, string connectAddress, int connectPort, CancellationToken cancellationToken = default);
        Task<NetshCommandResult> DeleteAsync(string proxyType, string listenAddress, int listenPort, CancellationToken cancellationToken = default);
        Task<HostEnvironmentInfo> GetHostEnvironmentInfoAsync(CancellationToken cancellationToken = default);
        Task<ConnectivityCheckResult> TestConnectivityAsync(string host, int port, int timeoutMs = 3000, CancellationToken cancellationToken = default);
    }
}
