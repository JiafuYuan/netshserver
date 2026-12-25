using System.ComponentModel.DataAnnotations;
using Volo.Abp.Application.Dtos;
using Yi.Abp.Domain.Shared.Consts;
using Yi.Abp.Domain.Shared.Enums;

namespace Yi.Abp.Application.Contracts.Dtos.PortProxy
{
    public class PortProxyRuleDto : EntityDto<Guid>
    {
        public string Name { get; set; } = string.Empty;
        public string? GroupName { get; set; }
        public string ProxyType { get; set; } = PortProxyTypeConsts.V4ToV4;
        public string ListenAddress { get; set; } = string.Empty;
        public int ListenPort { get; set; }
        public string ConnectAddress { get; set; } = string.Empty;
        public int ConnectPort { get; set; }
        public bool IsEnabled { get; set; }
        public int OrderNum { get; set; }
        public string? Remark { get; set; }
        public DateTime CreationTime { get; set; }
        public DateTime? LastModificationTime { get; set; }

        /// <summary>
        /// 与 Windows 系统实时状态对比结果
        /// </summary>
        public PortProxySyncStatusEnum SyncStatus { get; set; }

        /// <summary>
        /// 系统实时生效的目标地址（如系统存在）
        /// </summary>
        public string? SystemConnectAddress { get; set; }

        /// <summary>
        /// 系统实时生效的目标端口（如系统存在）
        /// </summary>
        public int? SystemConnectPort { get; set; }

        /// <summary>
        /// 对应的 netsh add 命令预览
        /// </summary>
        public string AddCommand { get; set; } = string.Empty;

        /// <summary>
        /// 对应的 netsh delete 命令预览
        /// </summary>
        public string DeleteCommand { get; set; } = string.Empty;
    }

    public class PortProxyRuleCreateUpdateInput
    {
        [Required(ErrorMessage = "规则名称不能为空")]
        [StringLength(128)]
        public string Name { get; set; } = string.Empty;

        [StringLength(64)]
        public string? GroupName { get; set; }

        [Required]
        [StringLength(16)]
        public string ProxyType { get; set; } = PortProxyTypeConsts.V4ToV4;

        [Required(ErrorMessage = "监听地址不能为空")]
        [StringLength(128)]
        public string ListenAddress { get; set; } = "0.0.0.0";

        [Range(1, 65535, ErrorMessage = "监听端口必须在 1 ~ 65535 之间")]
        public int ListenPort { get; set; }

        [Required(ErrorMessage = "目标地址不能为空")]
        [StringLength(128)]
        public string ConnectAddress { get; set; } = string.Empty;

        [Range(1, 65535, ErrorMessage = "目标端口必须在 1 ~ 65535 之间")]
        public int ConnectPort { get; set; }

        public bool IsEnabled { get; set; } = true;

        public int OrderNum { get; set; } = 0;

        [StringLength(500)]
        public string? Remark { get; set; }
    }

    public class PortProxyRuleGetListInput : PagedAndSortedResultRequestDto
    {
        public string? Keyword { get; set; }
        public string? GroupName { get; set; }
        public string? ProxyType { get; set; }
        public string? ListenAddress { get; set; }
        public string? ConnectAddress { get; set; }
        public bool? IsEnabled { get; set; }
    }

    public class SystemPortProxyDto
    {
        public string ProxyType { get; set; } = PortProxyTypeConsts.V4ToV4;
        public string ListenAddress { get; set; } = string.Empty;
        public int ListenPort { get; set; }
        public string ConnectAddress { get; set; } = string.Empty;
        public int ConnectPort { get; set; }
        public bool IsManaged { get; set; }
        public Guid? RuleId { get; set; }
        public string? RuleName { get; set; }
        public PortProxySyncStatusEnum SyncStatus { get; set; }
        public string AddCommand { get; set; } = string.Empty;
        public string DeleteCommand { get; set; } = string.Empty;
    }

    public class HostLocalAddressDto
    {
        public string InterfaceName { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public string AddressFamily { get; set; } = string.Empty;
    }

    public class HostEnvironmentDto
    {
        public string MachineName { get; set; } = string.Empty;
        public string OsDescription { get; set; } = string.Empty;
        public bool IsWindows { get; set; }
        public bool IsAdministrator { get; set; }
        public string IpHelperServiceStatus { get; set; } = "Unknown";
        public List<HostLocalAddressDto> LocalAddresses { get; set; } = new();
    }

    public class SystemPortProxySnapshotDto
    {
        public string Command { get; set; } = string.Empty;
        public bool IsSuccess { get; set; }
        public string RawOutput { get; set; } = string.Empty;
        public string ErrorMessage { get; set; } = string.Empty;
        public DateTime QueryTime { get; set; } = DateTime.Now;
        public HostEnvironmentDto HostInfo { get; set; } = new();
        public List<SystemPortProxyDto> Items { get; set; } = new();
    }

    public class DeleteSystemRuleInput
    {
        [Required]
        public string ProxyType { get; set; } = PortProxyTypeConsts.V4ToV4;

        [Required]
        public string ListenAddress { get; set; } = string.Empty;

        [Range(1, 65535)]
        public int ListenPort { get; set; }
    }

    public class BatchApplyResultDto
    {
        public int TotalCount { get; set; }
        public int SuccessCount { get; set; }
        public int FailedCount { get; set; }
        public List<string> Messages { get; set; } = new();
    }

    public class ImportSystemRulesResultDto
    {
        public int TotalSystemCount { get; set; }
        public int ImportedCount { get; set; }
        public int SkippedCount { get; set; }
    }

    public class TestConnectivityInput
    {
        [Required]
        public string Host { get; set; } = string.Empty;

        [Range(1, 65535)]
        public int Port { get; set; }

        public int TimeoutMs { get; set; } = 3000;
    }

    public class ConnectivityTestResultDto
    {
        public string Host { get; set; } = string.Empty;
        public int Port { get; set; }
        public bool IsReachable { get; set; }
        public long ElapsedMs { get; set; }
        public string Message { get; set; } = string.Empty;
    }

    public class PortProxyLogDto : EntityDto<Guid>
    {
        public Guid? RuleId { get; set; }
        public string Action { get; set; } = string.Empty;
        public string Command { get; set; } = string.Empty;
        public bool IsSuccess { get; set; }
        public int ExitCode { get; set; }
        public string? Output { get; set; }
        public string? ErrorMessage { get; set; }
        public string? OperatorName { get; set; }
        public DateTime CreationTime { get; set; }
    }

    public class PortProxyLogGetListInput : PagedAndSortedResultRequestDto
    {
        public string? Action { get; set; }
        public string? Keyword { get; set; }
        public bool? IsSuccess { get; set; }
    }

    public class PortProxyDashboardDto
    {
        public int TotalRuleCount { get; set; }
        public int EnabledRuleCount { get; set; }
        public int ActiveInSystemCount { get; set; }
        public int OutOfSyncCount { get; set; }
        public int UnmanagedSystemRuleCount { get; set; }
        public int TodayLogCount { get; set; }
        public HostEnvironmentDto HostInfo { get; set; } = new();
        public List<PortProxyRuleDto> RecentRules { get; set; } = new();
        public List<PortProxyLogDto> RecentLogs { get; set; } = new();
    }
}
