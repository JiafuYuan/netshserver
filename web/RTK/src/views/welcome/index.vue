<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { message } from "@/utils/message";
import {
  getPortProxyDashboard,
  applyAllEnabledRules,
  importSystemPortProxyRules,
  type PortProxyDashboardData,
  type PortProxySyncStatus
} from "@/api/portproxy";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";

defineOptions({
  name: "Welcome"
});

const router = useRouter();
const loading = ref(false);
const actionLoading = ref(false);
const dashboard = ref<PortProxyDashboardData | null>(null);

const statsCards = computed(() => [
  {
    title: "已配置规则总数",
    value: dashboard.value?.totalRuleCount ?? 0,
    sub: `已启用 ${dashboard.value?.enabledRuleCount ?? 0} 条`,
    icon: "ri:route-line",
    color: "#409EFF",
    bg: "#ecf5ff",
    route: "/portproxy/rules/index"
  },
  {
    title: "系统实时生效",
    value: dashboard.value?.activeInSystemCount ?? 0,
    sub: `未纳管 ${dashboard.value?.unmanagedSystemRuleCount ?? 0} 条`,
    icon: "ri:terminal-box-line",
    color: "#67C23A",
    bg: "#f0f9eb",
    route: "/portproxy/live/index"
  },
  {
    title: "待同步 / 异常规则",
    value: dashboard.value?.outOfSyncCount ?? 0,
    sub:
      (dashboard.value?.outOfSyncCount ?? 0) === 0
        ? "数据库与系统一致"
        : "建议执行一键同步",
    icon: "ri:alert-line",
    color: (dashboard.value?.outOfSyncCount ?? 0) > 0 ? "#E6A23C" : "#67C23A",
    bg: (dashboard.value?.outOfSyncCount ?? 0) > 0 ? "#fdf6ec" : "#f0f9eb",
    route: "/portproxy/rules/index"
  },
  {
    title: "今日执行命令",
    value: dashboard.value?.todayLogCount ?? 0,
    sub: "netsh 操作审计记录",
    icon: "ri:file-list-3-line",
    color: "#7846e5",
    bg: "#f6f4fe",
    route: "/portproxy/logs/index"
  }
]);

const syncStatusMap: Record<
  PortProxySyncStatus,
  { label: string; type: "success" | "info" | "warning" | "danger" }
> = {
  Active: { label: "已生效", type: "success" },
  Disabled: { label: "已停用", type: "info" },
  MissingInSystem: { label: "未生效", type: "warning" },
  Mismatch: { label: "目标不一致", type: "danger" },
  ResidualInSystem: { label: "系统残留", type: "danger" },
  Unmanaged: { label: "未纳管", type: "warning" }
};

async function loadDashboard() {
  loading.value = true;
  try {
    const res = await getPortProxyDashboard();
    dashboard.value = res.data;
  } finally {
    loading.value = false;
  }
}

async function handleApplyAll() {
  actionLoading.value = true;
  try {
    const res = await applyAllEnabledRules();
    const { totalCount, successCount, failedCount } = res.data;
    if (failedCount === 0) {
      message(`已同步 ${successCount}/${totalCount} 条启用规则到 Windows 系统`, {
        type: "success"
      });
    } else {
      message(
        `同步完成：成功 ${successCount} 条，失败 ${failedCount} 条，请查看执行日志`,
        { type: "warning" }
      );
    }
    await loadDashboard();
  } finally {
    actionLoading.value = false;
  }
}

async function handleImportFromSystem() {
  actionLoading.value = true;
  try {
    const res = await importSystemPortProxyRules();
    message(
      `扫描系统规则 ${res.data.totalSystemCount} 条，新导入 ${res.data.importedCount} 条，跳过 ${res.data.skippedCount} 条`,
      { type: "success" }
    );
    await loadDashboard();
  } finally {
    actionLoading.value = false;
  }
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    message(`已复制：${text}`, { type: "success" });
  } catch {
    message("复制失败，请手动复制", { type: "warning" });
  }
}

onMounted(() => {
  loadDashboard();
});
</script>

<template>
  <div v-loading="loading" class="p-1">
    <!-- 管理员权限提示 -->
    <el-alert
      v-if="dashboard && !dashboard.hostInfo.isAdministrator"
      class="mb-4"
      title="当前后端服务未以管理员身份运行"
      type="warning"
      show-icon
      :closable="false"
      description="Windows 执行 netsh interface portproxy add/delete 命令需要管理员权限。当前可正常查询实时转发状态与管理数据库配置，若需写入系统转发规则请以管理员权限启动服务端。"
    />

    <!-- KPI 卡片 -->
    <el-row :gutter="16" class="mb-4">
      <el-col
        v-for="card in statsCards"
        :key="card.title"
        :xs="24"
        :sm="12"
        :lg="6"
        class="mb-3 lg:mb-0"
      >
        <el-card
          shadow="hover"
          class="cursor-pointer transition-all"
          @click="router.push(card.route)"
        >
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm text-gray-500">{{ card.title }}</div>
              <div class="text-3xl font-bold mt-2 mb-1">{{ card.value }}</div>
              <div class="text-xs text-gray-400">{{ card.sub }}</div>
            </div>
            <div
              class="w-14 h-14 rounded-lg flex items-center justify-center"
              :style="{ backgroundColor: card.bg }"
            >
              <component
                :is="useRenderIcon(card.icon)"
                :style="{ color: card.color, fontSize: '28px' }"
              />
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 主机信息与快捷操作 -->
    <el-row :gutter="16" class="mb-4">
      <el-col :xs="24" :lg="15" class="mb-4 lg:mb-0">
        <el-card shadow="never">
          <template #header>
            <div class="flex items-center justify-between">
              <span class="font-semibold">主机与 Netsh 运行环境</span>
              <el-button
                size="small"
                :icon="useRenderIcon('ep:refresh')"
                @click="loadDashboard"
              >
                刷新状态
              </el-button>
            </div>
          </template>
          <el-descriptions
            v-if="dashboard"
            :column="2"
            border
            size="small"
          >
            <el-descriptions-item label="主机名称">
              {{ dashboard.hostInfo.machineName }}
            </el-descriptions-item>
            <el-descriptions-item label="操作系统">
              {{ dashboard.hostInfo.osDescription }}
            </el-descriptions-item>
            <el-descriptions-item label="管理员权限">
              <el-tag
                :type="dashboard.hostInfo.isAdministrator ? 'success' : 'danger'"
                size="small"
              >
                {{
                  dashboard.hostInfo.isAdministrator
                    ? "已具备管理员权限"
                    : "非管理员（仅只读/保存配置）"
                }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="IP Helper 服务 (iphlpsvc)">
              <el-tag
                :type="
                  dashboard.hostInfo.ipHelperServiceStatus === 'Running'
                    ? 'success'
                    : 'warning'
                "
                size="small"
              >
                {{ dashboard.hostInfo.ipHelperServiceStatus }}
              </el-tag>
            </el-descriptions-item>
            <el-descriptions-item label="可用监听地址" :span="2">
              <div class="flex flex-wrap gap-2">
                <el-tag
                  v-for="nic in dashboard.hostInfo.localAddresses"
                  :key="nic.address + nic.interfaceName"
                  size="small"
                  effect="plain"
                  class="cursor-pointer"
                  @click="copyText(nic.address)"
                >
                  {{ nic.address }} ({{ nic.interfaceName }})
                </el-tag>
              </div>
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="9">
        <el-card shadow="never" class="h-full">
          <template #header>
            <span class="font-semibold">快捷操作</span>
          </template>
          <div class="grid grid-cols-2 gap-3">
            <el-button
              type="primary"
              :icon="useRenderIcon('ri:arrow-left-right-line')"
              @click="router.push('/portproxy/rules/index')"
            >
              管理转发规则
            </el-button>
            <el-button
              type="success"
              plain
              :loading="actionLoading"
              :icon="useRenderIcon('ri:refresh-line')"
              @click="handleApplyAll"
            >
              一键同步到系统
            </el-button>
            <el-button
              type="warning"
              plain
              :loading="actionLoading"
              :icon="useRenderIcon('ri:download-cloud-2-line')"
              @click="handleImportFromSystem"
            >
              从系统导入规则
            </el-button>
            <el-button
              plain
              :icon="useRenderIcon('ri:terminal-box-line')"
              @click="router.push('/portproxy/live/index')"
            >
              查看系统实时表
            </el-button>
          </div>
          <div class="mt-4 p-3 rounded bg-gray-50 dark:bg-gray-800 text-xs text-gray-500 leading-6">
            <div>常用命令参考：</div>
            <div class="font-mono text-gray-700 dark:text-gray-300 truncate">
              netsh interface portproxy show v4tov4
            </div>
            <div class="font-mono text-gray-700 dark:text-gray-300 truncate">
              netsh interface portproxy add v4tov4 listenaddress=...
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 最近规则与最近日志 -->
    <el-row :gutter="16">
      <el-col :xs="24" :lg="14" class="mb-4 lg:mb-0">
        <el-card shadow="never">
          <template #header>
            <div class="flex items-center justify-between">
              <span class="font-semibold">转发规则一览</span>
              <el-button
                link
                type="primary"
                @click="router.push('/portproxy/rules/index')"
              >
                查看全部
              </el-button>
            </div>
          </template>
          <el-table
            :data="dashboard?.recentRules ?? []"
            size="small"
            empty-text="暂无转发规则，点击上方“管理转发规则”新增或从系统导入"
          >
            <el-table-column prop="name" label="规则名称" min-width="120" show-overflow-tooltip />
            <el-table-column label="类型" width="80" align="center">
              <template #default="{ row }">
                <el-tag size="small" effect="plain">{{ row.proxyType }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="监听 → 目标" min-width="240">
              <template #default="{ row }">
                <span class="font-mono text-xs">
                  {{ row.listenAddress }}:{{ row.listenPort }} → {{ row.connectAddress }}:{{ row.connectPort }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="系统状态" width="100" align="center">
              <template #default="{ row }">
                <el-tag
                  size="small"
                  :type="syncStatusMap[row.syncStatus]?.type ?? 'info'"
                >
                  {{ syncStatusMap[row.syncStatus]?.label ?? row.syncStatus }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>

      <el-col :xs="24" :lg="10">
        <el-card shadow="never">
          <template #header>
            <div class="flex items-center justify-between">
              <span class="font-semibold">最近命令执行日志</span>
              <el-button
                link
                type="primary"
                @click="router.push('/portproxy/logs/index')"
              >
                更多日志
              </el-button>
            </div>
          </template>
          <el-empty
            v-if="!dashboard?.recentLogs?.length"
            description="暂无执行记录"
            :image-size="60"
          />
          <el-timeline v-else class="pl-1 max-h-[340px] overflow-auto">
            <el-timeline-item
              v-for="log in dashboard.recentLogs"
              :key="log.id"
              :type="log.isSuccess ? 'success' : 'danger'"
              :timestamp="`${log.creationTime} · ${log.operatorName || 'system'}`"
              placement="top"
            >
              <div class="text-xs">
                <el-tag
                  size="small"
                  :type="log.isSuccess ? 'success' : 'danger'"
                  class="mr-1"
                >
                  {{ log.action }}
                </el-tag>
                <span class="font-mono break-all text-gray-600 dark:text-gray-300">
                  {{ log.command }}
                </span>
                <div v-if="log.errorMessage" class="text-red-500 mt-1">
                  {{ log.errorMessage }}
                </div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>
