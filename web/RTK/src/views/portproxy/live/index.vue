<script setup lang="ts">
import { ref, onMounted } from "vue";
import { message } from "@/utils/message";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import {
  getSystemPortProxyRules,
  importSystemPortProxyRules,
  applyAllEnabledRules,
  deleteSystemPortProxyRule,
  testPortProxyConnectivity,
  type SystemPortProxySnapshot,
  type SystemPortProxyItem,
  type PortProxySyncStatus
} from "@/api/portproxy";

defineOptions({
  name: "PortProxyLive"
});

const loading = ref(false);
const actionLoading = ref(false);
const proxyTypeFilter = ref("v4tov4");
const snapshot = ref<SystemPortProxySnapshot | null>(null);

const statusLabelMap: Record<
  PortProxySyncStatus,
  { label: string; type: "success" | "info" | "warning" | "danger" }
> = {
  Active: { label: "已纳管 · 一致", type: "success" },
  Disabled: { label: "已停用", type: "info" },
  MissingInSystem: { label: "未生效", type: "warning" },
  Mismatch: { label: "已纳管 · 目标不一致", type: "danger" },
  ResidualInSystem: { label: "数据库已停用（残留）", type: "danger" },
  Unmanaged: { label: "未纳管规则", type: "warning" }
};

async function loadSystemRules() {
  loading.value = true;
  try {
    const res = await getSystemPortProxyRules(proxyTypeFilter.value);
    snapshot.value = res.data;
  } finally {
    loading.value = false;
  }
}

async function handleImport() {
  actionLoading.value = true;
  try {
    const res = await importSystemPortProxyRules();
    message(
      `扫描 ${res.data.totalSystemCount} 条系统规则，导入 ${res.data.importedCount} 条，跳过 ${res.data.skippedCount} 条`,
      { type: "success" }
    );
    await loadSystemRules();
  } finally {
    actionLoading.value = false;
  }
}

async function handleApplyAll() {
  actionLoading.value = true;
  try {
    const res = await applyAllEnabledRules();
    message(
      `同步完成：成功 ${res.data.successCount}/${res.data.totalCount} 条`,
      { type: res.data.failedCount === 0 ? "success" : "warning" }
    );
    await loadSystemRules();
  } finally {
    actionLoading.value = false;
  }
}

async function handleDeleteSystemRule(row: SystemPortProxyItem) {
  actionLoading.value = true;
  try {
    await deleteSystemPortProxyRule({
      proxyType: row.proxyType,
      listenAddress: row.listenAddress,
      listenPort: row.listenPort
    });
    message(`已从 Windows 系统移除 ${row.listenAddress}:${row.listenPort}`, {
      type: "success"
    });
    await loadSystemRules();
  } finally {
    actionLoading.value = false;
  }
}

async function handleTestConnectivity(row: SystemPortProxyItem) {
  const res = await testPortProxyConnectivity({
    host: row.connectAddress,
    port: row.connectPort,
    timeoutMs: 3000
  });
  message(`${row.connectAddress}:${row.connectPort} -> ${res.data.message}`, {
    type: res.data.isReachable ? "success" : "error"
  });
}

async function copyCmd(cmd: string) {
  try {
    await navigator.clipboard.writeText(cmd);
    message("命令已复制到剪贴板", { type: "success" });
  } catch {
    message("复制失败，请手动复制", { type: "warning" });
  }
}

onMounted(() => {
  loadSystemRules();
});
</script>

<template>
  <div class="main">
    <el-card shadow="never" class="mb-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3 flex-wrap">
          <span class="font-semibold text-base">Windows 实时端口转发列表</span>
          <el-radio-group
            v-model="proxyTypeFilter"
            size="small"
            @change="loadSystemRules"
          >
            <el-radio-button value="v4tov4">v4tov4</el-radio-button>
            <el-radio-button value="all">全部 (all)</el-radio-button>
            <el-radio-button value="v4tov6">v4tov6</el-radio-button>
            <el-radio-button value="v6tov4">v6tov4</el-radio-button>
            <el-radio-button value="v6tov6">v6tov6</el-radio-button>
          </el-radio-group>
          <span v-if="snapshot" class="text-xs text-gray-400">
            查询时间：{{ snapshot.queryTime }}
          </span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <el-button
            type="primary"
            :icon="useRenderIcon('ep:refresh')"
            :loading="loading"
            @click="loadSystemRules"
          >
            刷新实时状态
          </el-button>
          <el-button
            type="warning"
            plain
            :loading="actionLoading"
            :icon="useRenderIcon('ri:download-cloud-2-line')"
            @click="handleImport"
          >
            导入未纳管规则到数据库
          </el-button>
          <el-button
            type="success"
            plain
            :loading="actionLoading"
            :icon="useRenderIcon('ri:refresh-line')"
            @click="handleApplyAll"
          >
            同步数据库启用规则
          </el-button>
        </div>
      </div>
    </el-card>

    <el-card shadow="never" class="mb-4">
      <template #header>
        <div class="flex items-center justify-between">
          <span>
            实时生效条目（共 {{ snapshot?.items?.length ?? 0 }} 条）
          </span>
          <el-tag
            v-if="snapshot?.hostInfo"
            :type="snapshot.hostInfo.isAdministrator ? 'success' : 'warning'"
            size="small"
          >
            {{
              snapshot.hostInfo.isAdministrator
                ? "管理员模式"
                : "普通权限模式（仅查询）"
            }}
          </el-tag>
        </div>
      </template>

      <el-table
        v-loading="loading"
        :data="snapshot?.items ?? []"
        border
        stripe
        empty-text="当前 Windows 系统中暂无生效的 netsh 端口转发规则"
      >
        <el-table-column label="类型" width="90" align="center">
          <template #default="{ row }">
            <el-tag size="small" effect="plain">{{ row.proxyType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="侦听地址 : 端口" min-width="190" align="center">
          <template #default="{ row }">
            <span class="font-mono text-xs">
              {{ row.listenAddress }}:{{ row.listenPort }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="目标地址 : 端口" min-width="190" align="center">
          <template #default="{ row }">
            <span class="font-mono text-xs">
              {{ row.connectAddress }}:{{ row.connectPort }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="纳管状态" min-width="170" align="center">
          <template #default="{ row }">
            <el-tag
              size="small"
              :type="
                statusLabelMap[row.syncStatus as PortProxySyncStatus]?.type ??
                'info'
              "
            >
              {{
                statusLabelMap[row.syncStatus as PortProxySyncStatus]?.label ??
                row.syncStatus
              }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="ruleName"
          label="对应数据库规则"
          min-width="150"
          align="center"
        >
          <template #default="{ row }">
            {{ row.ruleName || "-" }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="230" fixed="right" align="center">
          <template #default="{ row }">
            <el-button
              link
              type="warning"
              size="small"
              @click="handleTestConnectivity(row)"
            >
              测通
            </el-button>
            <el-button
              link
              type="info"
              size="small"
              @click="copyCmd(row.deleteCommand)"
            >
              复制删除命令
            </el-button>
            <el-popconfirm
              :title="`确认直接从 Windows netsh 删除监听 ${row.listenAddress}:${row.listenPort}？`"
              @confirm="handleDeleteSystemRule(row)"
            >
              <template #reference>
                <el-button link type="danger" size="small">
                  系统移除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <div class="flex items-center justify-between">
          <span class="font-medium">原始命令输出</span>
          <el-button
            v-if="snapshot?.command"
            size="small"
            link
            type="primary"
            @click="copyCmd(snapshot.command)"
          >
            复制查询命令
          </el-button>
        </div>
      </template>
      <div
        class="p-3 rounded bg-gray-900 text-gray-100 font-mono text-xs whitespace-pre-wrap leading-6"
      >
        <div class="text-green-400 mb-2">&gt; {{ snapshot?.command || "netsh interface portproxy show v4tov4" }}</div>
        <div v-if="snapshot?.rawOutput">{{ snapshot.rawOutput }}</div>
        <div v-else class="text-gray-400">（当前无任何 portproxy 输出记录）</div>
        <div v-if="snapshot?.errorMessage" class="text-red-400 mt-2">
          {{ snapshot.errorMessage }}
        </div>
      </div>
    </el-card>
  </div>
</template>
