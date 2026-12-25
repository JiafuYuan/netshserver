using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Yi.Abp.Application.Contracts.Dtos.PortProxy;

namespace Yi.Abp.Application.Contracts.IServices
{
    public interface IPortProxyService : IApplicationService
    {
        Task<PagedResultDto<PortProxyRuleDto>> GetListAsync(PortProxyRuleGetListInput input);
        Task<PortProxyRuleDto> GetAsync(Guid id);
        Task<PortProxyRuleDto> CreateAsync(PortProxyRuleCreateUpdateInput input);
        Task<PortProxyRuleDto> UpdateAsync(Guid id, PortProxyRuleCreateUpdateInput input);
        Task DeleteAsync(IEnumerable<Guid> ids);
        Task<PortProxyRuleDto> SetEnabledAsync(Guid id, bool isEnabled);
        Task<PortProxyRuleDto> ApplyRuleAsync(Guid id);
        Task<SystemPortProxySnapshotDto> GetSystemRulesAsync(string? proxyType = null);
        Task<ImportSystemRulesResultDto> ImportFromSystemAsync();
        Task<BatchApplyResultDto> ApplyAllEnabledAsync();
        Task DeleteSystemRuleAsync(DeleteSystemRuleInput input);
        Task<ConnectivityTestResultDto> TestConnectivityAsync(TestConnectivityInput input);
        Task<PortProxyDashboardDto> GetDashboardAsync();
        Task<PagedResultDto<PortProxyLogDto>> GetLogsAsync(PortProxyLogGetListInput input);
        Task ClearLogsAsync();
        Task<List<string>> GetGroupsAsync();
        Task<HostEnvironmentDto> GetHostInfoAsync();
    }
}
