using Mapster;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SqlSugar;
using Volo.Abp;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Guids;
using Volo.Abp.Users;
using Yi.Abp.Application.Contracts.Dtos.PortProxy;
using Yi.Abp.Application.Contracts.IServices;
using Yi.Abp.Domain.Entities;
using Yi.Abp.Domain.Managers;
using Yi.Abp.Domain.Shared.Consts;
using Yi.Abp.Domain.Shared.Enums;
using Yi.Framework.SqlSugarCore.Abstractions;

namespace Yi.Abp.Application.Services
{
    /// <summary>
    /// Windows Netsh 端口转发管理服务
    /// </summary>
    [Authorize]
    [Route("api/app/port-proxy")]
    public class PortProxyService : ApplicationService, IPortProxyService
    {
        private readonly ISqlSugarRepository<PortProxyRuleEntity, Guid> _ruleRepository;
        private readonly ISqlSugarRepository<PortProxyLogEntity, Guid> _logRepository;
        private readonly INetshPortProxyExecutor _executor;
        private readonly IGuidGenerator _guidGenerator;
        private readonly ICurrentUser _currentUser;

        public PortProxyService(
            ISqlSugarRepository<PortProxyRuleEntity, Guid> ruleRepository,
            ISqlSugarRepository<PortProxyLogEntity, Guid> logRepository,
            INetshPortProxyExecutor executor,
            IGuidGenerator guidGenerator,
            ICurrentUser currentUser)
        {
            _ruleRepository = ruleRepository;
            _logRepository = logRepository;
            _executor = executor;
            _guidGenerator = guidGenerator;
            _currentUser = currentUser;
        }

        [HttpGet]
        public async Task<PagedResultDto<PortProxyRuleDto>> GetListAsync([FromQuery] PortProxyRuleGetListInput input)
        {
            var pageIndex = input.SkipCount <= 0 ? 1 : input.SkipCount;
            var pageSize = input.MaxResultCount <= 0 ? 20 : input.MaxResultCount;

            RefAsync<int> total = 0;
            var entities = await _ruleRepository._DbQueryable
                .Where(x => !x.IsDeleted)
                .WhereIF(!string.IsNullOrWhiteSpace(input.Keyword),
                    x => x.Name.Contains(input.Keyword!) ||
                         x.ListenAddress.Contains(input.Keyword!) ||
                         x.ConnectAddress.Contains(input.Keyword!) ||
                         (x.GroupName != null && x.GroupName.Contains(input.Keyword!)) ||
                         (x.Remark != null && x.Remark.Contains(input.Keyword!)))
                .WhereIF(!string.IsNullOrWhiteSpace(input.GroupName), x => x.GroupName == input.GroupName)
                .WhereIF(!string.IsNullOrWhiteSpace(input.ProxyType), x => x.ProxyType == input.ProxyType)
                .WhereIF(!string.IsNullOrWhiteSpace(input.ListenAddress), x => x.ListenAddress.Contains(input.ListenAddress!))
                .WhereIF(!string.IsNullOrWhiteSpace(input.ConnectAddress), x => x.ConnectAddress.Contains(input.ConnectAddress!))
                .WhereIF(input.IsEnabled.HasValue, x => x.IsEnabled == input.IsEnabled!.Value)
                .OrderByDescending(x => x.OrderNum)
                .OrderByDescending(x => x.CreationTime)
                .ToPageListAsync(pageIndex, pageSize, total);

            var systemSnapshot = await _executor.ShowAsync("all");
            var systemMap = BuildSystemMap(systemSnapshot.Entries);

            var dtos = entities.Select(e => MapRuleToDto(e, systemMap)).ToList();
            return new PagedResultDto<PortProxyRuleDto>(total, dtos);
        }

        [HttpGet("{id}")]
        public async Task<PortProxyRuleDto> GetAsync([FromRoute] Guid id)
        {
            var entity = await _ruleRepository.GetFirstAsync(x => x.Id == id && !x.IsDeleted);
            if (entity == null)
            {
                throw new UserFriendlyException("未找到指定的转发规则");
            }

            var systemSnapshot = await _executor.ShowAsync(entity.ProxyType);
            var systemMap = BuildSystemMap(systemSnapshot.Entries);
            return MapRuleToDto(entity, systemMap);
        }

        [HttpPost]
        public async Task<PortProxyRuleDto> CreateAsync([FromBody] PortProxyRuleCreateUpdateInput input)
        {
            var proxyType = PortProxyTypeConsts.Normalize(input.ProxyType);
            var listenAddress = input.ListenAddress.Trim();
            var connectAddress = input.ConnectAddress.Trim();

            _executor.ValidateRuleParameters(proxyType, listenAddress, input.ListenPort, connectAddress, input.ConnectPort);
            await CheckDuplicateListenAsync(proxyType, listenAddress, input.ListenPort, null);

            var entity = new PortProxyRuleEntity(_guidGenerator.Create())
            {
                Name = input.Name.Trim(),
                GroupName = string.IsNullOrWhiteSpace(input.GroupName) ? null : input.GroupName.Trim(),
                ProxyType = proxyType,
                ListenAddress = listenAddress,
                ListenPort = input.ListenPort,
                ConnectAddress = connectAddress,
                ConnectPort = input.ConnectPort,
                IsEnabled = input.IsEnabled,
                OrderNum = input.OrderNum,
                Remark = string.IsNullOrWhiteSpace(input.Remark) ? null : input.Remark.Trim(),
                CreationTime = DateTime.Now,
                CreatorId = _currentUser.Id
            };

            if (entity.IsEnabled)
            {
                var cmdResult = await _executor.AddAsync(
                    entity.ProxyType,
                    entity.ListenAddress,
                    entity.ListenPort,
                    entity.ConnectAddress,
                    entity.ConnectPort);

                await WriteLogAsync(entity.Id, "Add", cmdResult);

                if (!cmdResult.IsSuccess)
                {
                    throw new UserFriendlyException($"系统 netsh 添加转发规则失败：{cmdResult.ErrorMessage}");
                }
            }

            await _ruleRepository.InsertAsync(entity);

            var systemSnapshot = await _executor.ShowAsync(entity.ProxyType);
            return MapRuleToDto(entity, BuildSystemMap(systemSnapshot.Entries));
        }

        [HttpPut("{id}")]
        public async Task<PortProxyRuleDto> UpdateAsync([FromRoute] Guid id, [FromBody] PortProxyRuleCreateUpdateInput input)
        {
            var entity = await _ruleRepository.GetFirstAsync(x => x.Id == id && !x.IsDeleted);
            if (entity == null)
            {
                throw new UserFriendlyException("未找到指定的转发规则");
            }

            var newProxyType = PortProxyTypeConsts.Normalize(input.ProxyType);
            var newListenAddress = input.ListenAddress.Trim();
            var newConnectAddress = input.ConnectAddress.Trim();

            _executor.ValidateRuleParameters(newProxyType, newListenAddress, input.ListenPort, newConnectAddress, input.ConnectPort);
            await CheckDuplicateListenAsync(newProxyType, newListenAddress, input.ListenPort, id);

            var oldKey = _executor.NormalizeListenKey(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
            var newKey = _executor.NormalizeListenKey(newProxyType, newListenAddress, input.ListenPort);
            var listenChanged = !string.Equals(oldKey, newKey, StringComparison.OrdinalIgnoreCase);

            // 如果旧规则处于启用状态且监听信息发生变化，或改为停用，则先删除系统旧规则
            if (entity.IsEnabled && (listenChanged || !input.IsEnabled))
            {
                var delResult = await _executor.DeleteAsync(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
                await WriteLogAsync(entity.Id, "Update-DeleteOld", delResult);
            }

            // 如果新规则处于启用状态，则写入/更新到系统 netsh
            if (input.IsEnabled)
            {
                var addResult = await _executor.AddAsync(
                    newProxyType,
                    newListenAddress,
                    input.ListenPort,
                    newConnectAddress,
                    input.ConnectPort);

                await WriteLogAsync(entity.Id, "Update", addResult);

                if (!addResult.IsSuccess)
                {
                    throw new UserFriendlyException($"系统 netsh 更新转发规则失败：{addResult.ErrorMessage}");
                }
            }

            entity.Name = input.Name.Trim();
            entity.GroupName = string.IsNullOrWhiteSpace(input.GroupName) ? null : input.GroupName.Trim();
            entity.ProxyType = newProxyType;
            entity.ListenAddress = newListenAddress;
            entity.ListenPort = input.ListenPort;
            entity.ConnectAddress = newConnectAddress;
            entity.ConnectPort = input.ConnectPort;
            entity.IsEnabled = input.IsEnabled;
            entity.OrderNum = input.OrderNum;
            entity.Remark = string.IsNullOrWhiteSpace(input.Remark) ? null : input.Remark.Trim();
            entity.LastModificationTime = DateTime.Now;
            entity.LastModifierId = _currentUser.Id;

            await _ruleRepository.UpdateAsync(entity);

            var systemSnapshot = await _executor.ShowAsync(entity.ProxyType);
            return MapRuleToDto(entity, BuildSystemMap(systemSnapshot.Entries));
        }

        [HttpDelete]
        public async Task DeleteAsync([FromQuery] IEnumerable<Guid> ids)
        {
            var idList = ids?.Distinct().ToList() ?? new List<Guid>();
            if (!idList.Any())
            {
                return;
            }

            var entities = await _ruleRepository._DbQueryable
                .Where(x => idList.Contains(x.Id) && !x.IsDeleted)
                .ToListAsync();

            var systemSnapshot = await _executor.ShowAsync("all");
            var systemMap = BuildSystemMap(systemSnapshot.Entries);

            foreach (var entity in entities)
            {
                var key = _executor.NormalizeListenKey(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
                if (systemMap.ContainsKey(key))
                {
                    var delResult = await _executor.DeleteAsync(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
                    await WriteLogAsync(entity.Id, "Delete", delResult);
                    if (!delResult.IsSuccess)
                    {
                        throw new UserFriendlyException($"删除系统规则 [{entity.ListenAddress}:{entity.ListenPort}] 失败：{delResult.ErrorMessage}");
                    }
                }

                entity.IsDeleted = true;
                entity.LastModificationTime = DateTime.Now;
                entity.LastModifierId = _currentUser.Id;
                await _ruleRepository.UpdateAsync(entity);
            }
        }

        [HttpPut("{id}/enable/{isEnabled}")]
        public async Task<PortProxyRuleDto> SetEnabledAsync([FromRoute] Guid id, [FromRoute] bool isEnabled)
        {
            var entity = await _ruleRepository.GetFirstAsync(x => x.Id == id && !x.IsDeleted);
            if (entity == null)
            {
                throw new UserFriendlyException("未找到指定的转发规则");
            }

            if (isEnabled)
            {
                var addResult = await _executor.AddAsync(
                    entity.ProxyType,
                    entity.ListenAddress,
                    entity.ListenPort,
                    entity.ConnectAddress,
                    entity.ConnectPort);
                await WriteLogAsync(entity.Id, "Enable", addResult);

                if (!addResult.IsSuccess)
                {
                    throw new UserFriendlyException($"启用规则失败：{addResult.ErrorMessage}");
                }
            }
            else
            {
                var systemSnapshot = await _executor.ShowAsync(entity.ProxyType);
                var key = _executor.NormalizeListenKey(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
                if (BuildSystemMap(systemSnapshot.Entries).ContainsKey(key))
                {
                    var delResult = await _executor.DeleteAsync(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
                    await WriteLogAsync(entity.Id, "Disable", delResult);
                    if (!delResult.IsSuccess)
                    {
                        throw new UserFriendlyException($"停用规则失败：{delResult.ErrorMessage}");
                    }
                }
            }

            entity.IsEnabled = isEnabled;
            entity.LastModificationTime = DateTime.Now;
            entity.LastModifierId = _currentUser.Id;
            await _ruleRepository.UpdateAsync(entity);

            var latest = await _executor.ShowAsync(entity.ProxyType);
            return MapRuleToDto(entity, BuildSystemMap(latest.Entries));
        }

        [HttpPost("{id}/apply")]
        public async Task<PortProxyRuleDto> ApplyRuleAsync([FromRoute] Guid id)
        {
            var entity = await _ruleRepository.GetFirstAsync(x => x.Id == id && !x.IsDeleted);
            if (entity == null)
            {
                throw new UserFriendlyException("未找到指定的转发规则");
            }

            if (entity.IsEnabled)
            {
                var addResult = await _executor.AddAsync(
                    entity.ProxyType,
                    entity.ListenAddress,
                    entity.ListenPort,
                    entity.ConnectAddress,
                    entity.ConnectPort);
                await WriteLogAsync(entity.Id, "Apply", addResult);

                if (!addResult.IsSuccess)
                {
                    throw new UserFriendlyException($"应用规则到系统失败：{addResult.ErrorMessage}");
                }
            }
            else
            {
                var delResult = await _executor.DeleteAsync(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
                await WriteLogAsync(entity.Id, "Apply-Disable", delResult);
            }

            var latest = await _executor.ShowAsync(entity.ProxyType);
            return MapRuleToDto(entity, BuildSystemMap(latest.Entries));
        }

        [HttpGet("system-rules")]
        public async Task<SystemPortProxySnapshotDto> GetSystemRulesAsync([FromQuery] string? proxyType = null)
        {
            var queryResult = await _executor.ShowAsync(proxyType);
            var hostInfo = await _executor.GetHostEnvironmentInfoAsync();
            var dbRules = await _ruleRepository._DbQueryable.Where(x => !x.IsDeleted).ToListAsync();

            var dbMap = new Dictionary<string, PortProxyRuleEntity>(StringComparer.OrdinalIgnoreCase);
            foreach (var r in dbRules)
            {
                var key = _executor.NormalizeListenKey(r.ProxyType, r.ListenAddress, r.ListenPort);
                dbMap.TryAdd(key, r);
            }

            var items = queryResult.Entries.Select(entry =>
            {
                var key = _executor.NormalizeListenKey(entry.ProxyType, entry.ListenAddress, entry.ListenPort);
                dbMap.TryGetValue(key, out var matched);

                var status = PortProxySyncStatusEnum.Unmanaged;
                if (matched != null)
                {
                    if (!matched.IsEnabled)
                    {
                        status = PortProxySyncStatusEnum.ResidualInSystem;
                    }
                    else if (string.Equals(matched.ConnectAddress, entry.ConnectAddress, StringComparison.OrdinalIgnoreCase) &&
                             matched.ConnectPort == entry.ConnectPort)
                    {
                        status = PortProxySyncStatusEnum.Active;
                    }
                    else
                    {
                        status = PortProxySyncStatusEnum.Mismatch;
                    }
                }

                var displayListen = entry.ListenAddress == "*"
                    ? (entry.ProxyType.StartsWith("v6") ? "::" : "0.0.0.0")
                    : entry.ListenAddress;

                return new SystemPortProxyDto
                {
                    ProxyType = entry.ProxyType,
                    ListenAddress = entry.ListenAddress,
                    ListenPort = entry.ListenPort,
                    ConnectAddress = entry.ConnectAddress,
                    ConnectPort = entry.ConnectPort,
                    IsManaged = matched != null,
                    RuleId = matched?.Id,
                    RuleName = matched?.Name,
                    SyncStatus = status,
                    AddCommand = _executor.BuildAddCommand(entry.ProxyType, displayListen, entry.ListenPort, entry.ConnectAddress, entry.ConnectPort),
                    DeleteCommand = _executor.BuildDeleteCommand(entry.ProxyType, displayListen, entry.ListenPort)
                };
            }).ToList();

            return new SystemPortProxySnapshotDto
            {
                Command = queryResult.Command,
                IsSuccess = queryResult.IsSuccess,
                RawOutput = queryResult.RawOutput,
                ErrorMessage = queryResult.ErrorMessage,
                QueryTime = DateTime.Now,
                HostInfo = hostInfo.Adapt<HostEnvironmentDto>(),
                Items = items
            };
        }

        [HttpPost("import-from-system")]
        public async Task<ImportSystemRulesResultDto> ImportFromSystemAsync()
        {
            var queryResult = await _executor.ShowAsync("all");
            if (!queryResult.IsSuccess)
            {
                throw new UserFriendlyException($"读取系统转发规则失败：{queryResult.ErrorMessage}");
            }

            var dbRules = await _ruleRepository._DbQueryable.Where(x => !x.IsDeleted).ToListAsync();
            var existingKeys = dbRules
                .Select(r => _executor.NormalizeListenKey(r.ProxyType, r.ListenAddress, r.ListenPort))
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            var importedCount = 0;
            var skippedCount = 0;

            foreach (var entry in queryResult.Entries)
            {
                var key = _executor.NormalizeListenKey(entry.ProxyType, entry.ListenAddress, entry.ListenPort);
                if (existingKeys.Contains(key))
                {
                    skippedCount++;
                    continue;
                }

                var listenAddr = entry.ListenAddress == "*"
                    ? (entry.ProxyType.StartsWith("v6") ? "::" : "0.0.0.0")
                    : entry.ListenAddress;

                var entity = new PortProxyRuleEntity(_guidGenerator.Create())
                {
                    Name = $"系统导入 {listenAddr}:{entry.ListenPort} -> {entry.ConnectAddress}:{entry.ConnectPort}",
                    GroupName = "系统导入",
                    ProxyType = entry.ProxyType,
                    ListenAddress = listenAddr,
                    ListenPort = entry.ListenPort,
                    ConnectAddress = entry.ConnectAddress,
                    ConnectPort = entry.ConnectPort,
                    IsEnabled = true,
                    OrderNum = 0,
                    Remark = $"于 {DateTime.Now:yyyy-MM-dd HH:mm:ss} 从 Windows netsh 导入",
                    CreationTime = DateTime.Now,
                    CreatorId = _currentUser.Id
                };

                await _ruleRepository.InsertAsync(entity);
                existingKeys.Add(key);
                importedCount++;
            }

            await WriteLogAsync(null, "ImportFromSystem", new NetshCommandResult
            {
                Command = queryResult.Command,
                IsSuccess = true,
                ExitCode = queryResult.ExitCode,
                Output = $"共扫描系统规则 {queryResult.Entries.Count} 条，新导入 {importedCount} 条，跳过已纳管 {skippedCount} 条。"
            });

            return new ImportSystemRulesResultDto
            {
                TotalSystemCount = queryResult.Entries.Count,
                ImportedCount = importedCount,
                SkippedCount = skippedCount
            };
        }

        [HttpPost("apply-all")]
        public async Task<BatchApplyResultDto> ApplyAllEnabledAsync()
        {
            var enabledRules = await _ruleRepository._DbQueryable
                .Where(x => !x.IsDeleted && x.IsEnabled)
                .ToListAsync();

            var result = new BatchApplyResultDto
            {
                TotalCount = enabledRules.Count
            };

            foreach (var rule in enabledRules)
            {
                var cmdResult = await _executor.AddAsync(
                    rule.ProxyType,
                    rule.ListenAddress,
                    rule.ListenPort,
                    rule.ConnectAddress,
                    rule.ConnectPort);

                await WriteLogAsync(rule.Id, "ApplyAll", cmdResult);

                if (cmdResult.IsSuccess)
                {
                    result.SuccessCount++;
                }
                else
                {
                    result.FailedCount++;
                    result.Messages.Add($"{rule.Name} ({rule.ListenAddress}:{rule.ListenPort}): {cmdResult.ErrorMessage}");
                }
            }

            return result;
        }

        [HttpPost("delete-system-rule")]
        public async Task DeleteSystemRuleAsync([FromBody] DeleteSystemRuleInput input)
        {
            var cmdResult = await _executor.DeleteAsync(input.ProxyType, input.ListenAddress, input.ListenPort);
            await WriteLogAsync(null, "DeleteSystemRule", cmdResult);

            if (!cmdResult.IsSuccess)
            {
                throw new UserFriendlyException($"删除系统规则失败：{cmdResult.ErrorMessage}");
            }
        }

        [HttpPost("test-connectivity")]
        public async Task<ConnectivityTestResultDto> TestConnectivityAsync([FromBody] TestConnectivityInput input)
        {
            var res = await _executor.TestConnectivityAsync(input.Host, input.Port, input.TimeoutMs);
            return res.Adapt<ConnectivityTestResultDto>();
        }

        [HttpGet("dashboard")]
        public async Task<PortProxyDashboardDto> GetDashboardAsync()
        {
            var hostInfo = await _executor.GetHostEnvironmentInfoAsync();
            var systemSnapshot = await _executor.ShowAsync("all");
            var systemMap = BuildSystemMap(systemSnapshot.Entries);

            var allRules = await _ruleRepository._DbQueryable
                .Where(x => !x.IsDeleted)
                .OrderByDescending(x => x.OrderNum)
                .OrderByDescending(x => x.CreationTime)
                .ToListAsync();

            var allRuleDtos = allRules.Select(r => MapRuleToDto(r, systemMap)).ToList();

            var managedKeys = allRules
                .Select(r => _executor.NormalizeListenKey(r.ProxyType, r.ListenAddress, r.ListenPort))
                .ToHashSet(StringComparer.OrdinalIgnoreCase);

            var unmanagedCount = systemSnapshot.Entries
                .Count(e => !managedKeys.Contains(_executor.NormalizeListenKey(e.ProxyType, e.ListenAddress, e.ListenPort)));

            var todayStart = DateTime.Today;
            var todayLogCount = await _logRepository._DbQueryable
                .Where(x => x.CreationTime >= todayStart)
                .CountAsync();

            var recentLogs = await _logRepository._DbQueryable
                .OrderByDescending(x => x.CreationTime)
                .Take(10)
                .ToListAsync();

            return new PortProxyDashboardDto
            {
                TotalRuleCount = allRuleDtos.Count,
                EnabledRuleCount = allRuleDtos.Count(x => x.IsEnabled),
                ActiveInSystemCount = systemSnapshot.Entries.Count,
                OutOfSyncCount = allRuleDtos.Count(x =>
                    x.SyncStatus == PortProxySyncStatusEnum.MissingInSystem ||
                    x.SyncStatus == PortProxySyncStatusEnum.Mismatch ||
                    x.SyncStatus == PortProxySyncStatusEnum.ResidualInSystem),
                UnmanagedSystemRuleCount = unmanagedCount,
                TodayLogCount = todayLogCount,
                HostInfo = hostInfo.Adapt<HostEnvironmentDto>(),
                RecentRules = allRuleDtos.Take(8).ToList(),
                RecentLogs = recentLogs.Adapt<List<PortProxyLogDto>>()
            };
        }

        [HttpGet("logs")]
        public async Task<PagedResultDto<PortProxyLogDto>> GetLogsAsync([FromQuery] PortProxyLogGetListInput input)
        {
            var pageIndex = input.SkipCount <= 0 ? 1 : input.SkipCount;
            var pageSize = input.MaxResultCount <= 0 ? 20 : input.MaxResultCount;

            RefAsync<int> total = 0;
            var entities = await _logRepository._DbQueryable
                .WhereIF(!string.IsNullOrWhiteSpace(input.Action), x => x.Action == input.Action)
                .WhereIF(input.IsSuccess.HasValue, x => x.IsSuccess == input.IsSuccess!.Value)
                .WhereIF(!string.IsNullOrWhiteSpace(input.Keyword),
                    x => x.Command.Contains(input.Keyword!) ||
                         (x.Output != null && x.Output.Contains(input.Keyword!)) ||
                         (x.ErrorMessage != null && x.ErrorMessage.Contains(input.Keyword!)) ||
                         (x.OperatorName != null && x.OperatorName.Contains(input.Keyword!)))
                .OrderByDescending(x => x.CreationTime)
                .ToPageListAsync(pageIndex, pageSize, total);

            return new PagedResultDto<PortProxyLogDto>(total, entities.Adapt<List<PortProxyLogDto>>());
        }

        [HttpDelete("logs/clear")]
        public async Task ClearLogsAsync()
        {
            await _logRepository.DeleteAsync(x => true);
        }

        [HttpGet("groups")]
        public async Task<List<string>> GetGroupsAsync()
        {
            var groups = await _ruleRepository._DbQueryable
                .Where(x => !x.IsDeleted && !string.IsNullOrEmpty(x.GroupName))
                .Select(x => x.GroupName!)
                .Distinct()
                .ToListAsync();

            return groups.OrderBy(x => x).ToList();
        }

        [HttpGet("host-info")]
        public async Task<HostEnvironmentDto> GetHostInfoAsync()
        {
            var info = await _executor.GetHostEnvironmentInfoAsync();
            return info.Adapt<HostEnvironmentDto>();
        }

        private async Task CheckDuplicateListenAsync(string proxyType, string listenAddress, int listenPort, Guid? excludeId)
        {
            var targetKey = _executor.NormalizeListenKey(proxyType, listenAddress, listenPort);
            var candidates = await _ruleRepository._DbQueryable
                .Where(x => !x.IsDeleted && x.ProxyType == proxyType && x.ListenPort == listenPort)
                .WhereIF(excludeId.HasValue, x => x.Id != excludeId!.Value)
                .ToListAsync();

            if (candidates.Any(x => string.Equals(
                    _executor.NormalizeListenKey(x.ProxyType, x.ListenAddress, x.ListenPort),
                    targetKey,
                    StringComparison.OrdinalIgnoreCase)))
            {
                throw new UserFriendlyException($"已存在相同的监听规则：{proxyType} {listenAddress}:{listenPort}");
            }
        }

        private Dictionary<string, SystemPortProxyEntry> BuildSystemMap(List<SystemPortProxyEntry> entries)
        {
            var map = new Dictionary<string, SystemPortProxyEntry>(StringComparer.OrdinalIgnoreCase);
            foreach (var entry in entries)
            {
                var key = _executor.NormalizeListenKey(entry.ProxyType, entry.ListenAddress, entry.ListenPort);
                map[key] = entry;
            }
            return map;
        }

        private PortProxyRuleDto MapRuleToDto(PortProxyRuleEntity entity, Dictionary<string, SystemPortProxyEntry> systemMap)
        {
            var dto = entity.Adapt<PortProxyRuleDto>();
            var key = _executor.NormalizeListenKey(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
            systemMap.TryGetValue(key, out var sysEntry);

            if (sysEntry != null)
            {
                dto.SystemConnectAddress = sysEntry.ConnectAddress;
                dto.SystemConnectPort = sysEntry.ConnectPort;

                if (!entity.IsEnabled)
                {
                    dto.SyncStatus = PortProxySyncStatusEnum.ResidualInSystem;
                }
                else if (string.Equals(entity.ConnectAddress, sysEntry.ConnectAddress, StringComparison.OrdinalIgnoreCase) &&
                         entity.ConnectPort == sysEntry.ConnectPort)
                {
                    dto.SyncStatus = PortProxySyncStatusEnum.Active;
                }
                else
                {
                    dto.SyncStatus = PortProxySyncStatusEnum.Mismatch;
                }
            }
            else
            {
                dto.SyncStatus = entity.IsEnabled
                    ? PortProxySyncStatusEnum.MissingInSystem
                    : PortProxySyncStatusEnum.Disabled;
            }

            dto.AddCommand = _executor.BuildAddCommand(entity.ProxyType, entity.ListenAddress, entity.ListenPort, entity.ConnectAddress, entity.ConnectPort);
            dto.DeleteCommand = _executor.BuildDeleteCommand(entity.ProxyType, entity.ListenAddress, entity.ListenPort);
            return dto;
        }

        private async Task WriteLogAsync(Guid? ruleId, string action, NetshCommandResult cmdResult)
        {
            try
            {
                var log = new PortProxyLogEntity(_guidGenerator.Create())
                {
                    RuleId = ruleId,
                    Action = action,
                    Command = cmdResult.Command,
                    IsSuccess = cmdResult.IsSuccess,
                    ExitCode = cmdResult.ExitCode,
                    Output = string.IsNullOrWhiteSpace(cmdResult.Output) ? null : cmdResult.Output,
                    ErrorMessage = string.IsNullOrWhiteSpace(cmdResult.ErrorMessage) ? null : cmdResult.ErrorMessage,
                    OperatorName = _currentUser.UserName ?? "system",
                    CreationTime = DateTime.Now
                };

                await _logRepository.InsertAsync(log);
            }
            catch
            {
                // 日志写入失败不应影响主业务流程
            }
        }
    }
}
