import { http } from "@/utils/http";

export type PortProxySyncStatus =
  | "Active"
  | "Disabled"
  | "MissingInSystem"
  | "Mismatch"
  | "ResidualInSystem"
  | "Unmanaged";

export interface PortProxyRuleItem {
  id: string;
  name: string;
  groupName?: string | null;
  proxyType: "v4tov4" | "v4tov6" | "v6tov4" | "v6tov6" | string;
  listenAddress: string;
  listenPort: number;
  connectAddress: string;
  connectPort: number;
  isEnabled: boolean;
  orderNum: number;
  remark?: string | null;
  creationTime: string;
  lastModificationTime?: string | null;
  syncStatus: PortProxySyncStatus;
  systemConnectAddress?: string | null;
  systemConnectPort?: number | null;
  addCommand: string;
  deleteCommand: string;
}

export interface PortProxyRuleFormModel {
  name: string;
  groupName?: string;
  proxyType: string;
  listenAddress: string;
  listenPort: number;
  connectAddress: string;
  connectPort: number;
  isEnabled: boolean;
  orderNum: number;
  remark?: string;
}

export interface HostLocalAddress {
  interfaceName: string;
  address: string;
  addressFamily: string;
}

export interface HostEnvironmentInfo {
  machineName: string;
  osDescription: string;
  isWindows: boolean;
  isAdministrator: boolean;
  ipHelperServiceStatus: string;
  localAddresses: HostLocalAddress[];
}

export interface SystemPortProxyItem {
  proxyType: string;
  listenAddress: string;
  listenPort: number;
  connectAddress: string;
  connectPort: number;
  isManaged: boolean;
  ruleId?: string | null;
  ruleName?: string | null;
  syncStatus: PortProxySyncStatus;
  addCommand: string;
  deleteCommand: string;
}

export interface SystemPortProxySnapshot {
  command: string;
  isSuccess: boolean;
  rawOutput: string;
  errorMessage: string;
  queryTime: string;
  hostInfo: HostEnvironmentInfo;
  items: SystemPortProxyItem[];
}

export interface PortProxyLogItem {
  id: string;
  ruleId?: string | null;
  action: string;
  command: string;
  isSuccess: boolean;
  exitCode: number;
  output?: string | null;
  errorMessage?: string | null;
  operatorName?: string | null;
  creationTime: string;
}

export interface PortProxyDashboardData {
  totalRuleCount: number;
  enabledRuleCount: number;
  activeInSystemCount: number;
  outOfSyncCount: number;
  unmanagedSystemRuleCount: number;
  todayLogCount: number;
  hostInfo: HostEnvironmentInfo;
  recentRules: PortProxyRuleItem[];
  recentLogs: PortProxyLogItem[];
}

export interface PagedResponse<T> {
  totalCount: number;
  items: T[];
}

export interface ConnectivityTestResult {
  host: string;
  port: number;
  isReachable: boolean;
  elapsedMs: number;
  message: string;
}

export interface BatchApplyResult {
  totalCount: number;
  successCount: number;
  failedCount: number;
  messages: string[];
}

export interface ImportSystemRulesResult {
  totalSystemCount: number;
  importedCount: number;
  skippedCount: number;
}

/** 分页查询转发规则 */
export const getPortProxyList = (params?: Record<string, any>) => {
  return http.request<{ data: PagedResponse<PortProxyRuleItem> }>(
    "get",
    "/port-proxy",
    { params }
  );
};

/** 查询单条转发规则 */
export const getPortProxy = (id: string) => {
  return http.request<{ data: PortProxyRuleItem }>("get", `/port-proxy/${id}`);
};

/** 新增转发规则 */
export const createPortProxy = (data: PortProxyRuleFormModel) => {
  return http.request<{ data: PortProxyRuleItem }>("post", "/port-proxy", {
    data
  });
};

/** 修改转发规则 */
export const updatePortProxy = (id: string, data: PortProxyRuleFormModel) => {
  return http.request<{ data: PortProxyRuleItem }>(
    "put",
    `/port-proxy/${id}`,
    { data }
  );
};

/** 删除转发规则 */
export const deletePortProxy = (ids: string[]) => {
  return http.request("delete", "/port-proxy", { params: { ids } });
};

/** 启用 / 停用转发规则 */
export const setPortProxyEnabled = (id: string, isEnabled: boolean) => {
  return http.request<{ data: PortProxyRuleItem }>(
    "put",
    `/port-proxy/${id}/enable/${isEnabled}`
  );
};

/** 重新应用单条规则到 Windows 系统 */
export const applyPortProxyRule = (id: string) => {
  return http.request<{ data: PortProxyRuleItem }>(
    "post",
    `/port-proxy/${id}/apply`
  );
};

/** 获取 Windows 实时生效的 netsh 转发规则 */
export const getSystemPortProxyRules = (proxyType?: string) => {
  return http.request<{ data: SystemPortProxySnapshot }>(
    "get",
    "/port-proxy/system-rules",
    { params: proxyType ? { proxyType } : {} }
  );
};

/** 从 Windows 系统导入未纳管的转发规则 */
export const importSystemPortProxyRules = () => {
  return http.request<{ data: ImportSystemRulesResult }>(
    "post",
    "/port-proxy/import-from-system"
  );
};

/** 一键同步所有已启用规则到 Windows 系统 */
export const applyAllEnabledRules = () => {
  return http.request<{ data: BatchApplyResult }>(
    "post",
    "/port-proxy/apply-all"
  );
};

/** 直接删除 Windows 系统中的实时规则 */
export const deleteSystemPortProxyRule = (data: {
  proxyType: string;
  listenAddress: string;
  listenPort: number;
}) => {
  return http.request("post", "/port-proxy/delete-system-rule", { data });
};

/** 测试目标地址端口 TCP 连通性 */
export const testPortProxyConnectivity = (data: {
  host: string;
  port: number;
  timeoutMs?: number;
}) => {
  return http.request<{ data: ConnectivityTestResult }>(
    "post",
    "/port-proxy/test-connectivity",
    { data }
  );
};

/** 获取总览仪表盘数据 */
export const getPortProxyDashboard = () => {
  return http.request<{ data: PortProxyDashboardData }>(
    "get",
    "/port-proxy/dashboard"
  );
};

/** 分页查询执行日志 */
export const getPortProxyLogs = (params?: Record<string, any>) => {
  return http.request<{ data: PagedResponse<PortProxyLogItem> }>(
    "get",
    "/port-proxy/logs",
    { params }
  );
};

/** 清空执行日志 */
export const clearPortProxyLogs = () => {
  return http.request("delete", "/port-proxy/logs/clear");
};

/** 获取分组列表 */
export const getPortProxyGroups = () => {
  return http.request<{ data: string[] }>("get", "/port-proxy/groups");
};

/** 获取主机网络与权限信息 */
export const getHostEnvironmentInfo = () => {
  return http.request<{ data: HostEnvironmentInfo }>(
    "get",
    "/port-proxy/host-info"
  );
};
