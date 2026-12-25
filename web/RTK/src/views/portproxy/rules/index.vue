<script setup lang="ts">
import { ref, reactive, onMounted, h, toRaw } from "vue";
import { ElMessageBox } from "element-plus";
import { deviceDetection } from "@pureadmin/utils";
import { message } from "@/utils/message";
import { addDialog } from "@/components/ReDialog";
import { PureTableBar } from "@/components/RePureTableBar";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import type { PaginationProps } from "@pureadmin/table";
import RuleForm from "./form.vue";
import {
  getPortProxyList,
  createPortProxy,
  updatePortProxy,
  deletePortProxy,
  setPortProxyEnabled,
  applyPortProxyRule,
  applyAllEnabledRules,
  importSystemPortProxyRules,
  testPortProxyConnectivity,
  getPortProxyGroups,
  getHostEnvironmentInfo,
  type PortProxyRuleItem,
  type PortProxyRuleFormModel,
  type PortProxySyncStatus,
  type HostEnvironmentInfo
} from "@/api/portproxy";

import AddFill from "@iconify-icons/ri/add-circle-line";
import EditPen from "@iconify-icons/ep/edit-pen";
import Delete from "@iconify-icons/ep/delete";
import Refresh from "@iconify-icons/ep/refresh";

defineOptions({
  name: "PortProxyRules"
});

const searchFormRef = ref();
const formRef = ref();
const loading = ref(false);
const batchLoading = ref(false);
const dataList = ref<PortProxyRuleItem[]>([]);
const selectedIds = ref<string[]>([]);
const groupOptions = ref<string[]>([]);
const hostInfo = ref<HostEnvironmentInfo | null>(null);
const switchLoadingMap = ref<Record<string, boolean>>({});
const rowActionLoading = ref<Record<string, boolean>>({});

const queryForm = reactive({
  keyword: "",
  groupName: "",
  proxyType: "",
  isEnabled: undefined as boolean | undefined,
  skipCount: 1,
  maxResultCount: 15
});

const pagination = reactive<PaginationProps>({
  total: 0,
  pageSize: 15,
  currentPage: 1,
  background: true
});

const syncStatusConfig: Record<
  PortProxySyncStatus,
  { label: string; type: "success" | "info" | "warning" | "danger"; tip: string }
> = {
  Active: {
    label: "已生效",
    type: "success",
    tip: "已在 Windows netsh 中生效且配置一致"
  },
  Disabled: {
    label: "已停用",
    type: "info",
    tip: "规则已停用，系统中无对应监听"
  },
  MissingInSystem: {
    label: "未生效",
    type: "warning",
    tip: "数据库为启用状态，但 Windows 系统中未找到该规则，可点击同步应用"
  },
  Mismatch: {
    label: "目标不一致",
    type: "danger",
    tip: "系统监听端口存在，但转发目标与数据库配置不一致"
  },
  ResidualInSystem: {
    label: "系统残留",
    type: "danger",
    tip: "数据库已停用，但 Windows 系统中仍存在该转发规则"
  },
  Unmanaged: {
    label: "未纳管",
    type: "warning",
    tip: "仅存在于系统"
  }
};

const columns: TableColumnList = [
  { type: "selection", width: 48, align: "center" },
  { label: "规则名称", prop: "name", minWidth: 150, slot: "name" },
  { label: "类型", prop: "proxyType", width: 90, slot: "proxyType" },
  { label: "监听地址 : 端口", minWidth: 185, slot: "listen" },
  { label: "目标地址 : 端口", minWidth: 185, slot: "connect" },
  { label: "启用状态", width: 100, slot: "isEnabled" },
  { label: "系统实时状态", width: 120, slot: "syncStatus" },
  { label: "备注", prop: "remark", minWidth: 140, showOverflowTooltip: true },
  { label: "操作", fixed: "right", width: 290, slot: "operation" }
];

async function onSearch() {
  loading.value = true;
  try {
    const params: Record<string, any> = { ...toRaw(queryForm) };
    if (params.isEnabled === undefined || params.isEnabled === "") {
      delete params.isEnabled;
    }
    const res = await getPortProxyList(params);
    dataList.value = res.data.items;
    pagination.total = res.data.totalCount;
  } finally {
    loading.value = false;
  }
}

async function loadMeta() {
  const [groupsRes, hostRes] = await Promise.all([
    getPortProxyGroups(),
    getHostEnvironmentInfo()
  ]);
  groupOptions.value = groupsRes.data || [];
  hostInfo.value = hostRes.data;
}

function resetSearch() {
  searchFormRef.value?.resetFields();
  queryForm.keyword = "";
  queryForm.groupName = "";
  queryForm.proxyType = "";
  queryForm.isEnabled = undefined;
  queryForm.skipCount = 1;
  pagination.currentPage = 1;
  onSearch();
}

function handleSizeChange(val: number) {
  queryForm.maxResultCount = val;
  pagination.pageSize = val;
  onSearch();
}

function handleCurrentChange(val: number) {
  queryForm.skipCount = val;
  pagination.currentPage = val;
  onSearch();
}

function handleSelectionChange(rows: PortProxyRuleItem[]) {
  selectedIds.value = rows.map(r => r.id);
}

function openDialog(mode: "新增" | "修改" = "新增", row?: PortProxyRuleItem) {
  const defaultListen =
    hostInfo.value?.localAddresses.find(
      a => a.addressFamily === "IPv4" && a.address !== "0.0.0.0" && a.address !== "127.0.0.1"
    )?.address || "0.0.0.0";

  const formModel: PortProxyRuleFormModel = {
    name: row?.name ?? "",
    groupName: row?.groupName ?? "",
    proxyType: row?.proxyType ?? "v4tov4",
    listenAddress: row?.listenAddress ?? defaultListen,
    listenPort: row?.listenPort ?? 35600,
    connectAddress: row?.connectAddress ?? "",
    connectPort: row?.connectPort ?? 80,
    isEnabled: row?.isEnabled ?? true,
    orderNum: row?.orderNum ?? 0,
    remark: row?.remark ?? ""
  };

  addDialog({
    title: `${mode}端口转发规则`,
    props: {
      formInline: formModel,
      localAddresses: hostInfo.value?.localAddresses ?? [],
      groupOptions: groupOptions.value
    },
    width: "640px",
    draggable: true,
    fullscreen: deviceDetection(),
    fullscreenIcon: true,
    closeOnClickModal: false,
    contentRenderer: () =>
      h(RuleForm, {
        ref: formRef,
        formInline: formModel,
        localAddresses: hostInfo.value?.localAddresses ?? [],
        groupOptions: groupOptions.value
      }),
    beforeSure: (done, { options }) => {
      const formInstance = formRef.value.getRef();
      const curData = options.props.formInline as PortProxyRuleFormModel;
      formInstance.validate(async (valid: boolean) => {
        if (!valid) return;
        try {
          if (mode === "新增") {
            await createPortProxy(curData);
            message(`已新增转发规则「${curData.name}」`, { type: "success" });
          } else if (row) {
            await updatePortProxy(row.id, curData);
            message(`已更新转发规则「${curData.name}」`, { type: "success" });
          }
          done();
          await Promise.all([onSearch(), loadMeta()]);
        } catch {
          // 错误已由全局拦截器提示
        }
      });
    }
  });
}

async function handleToggleEnable(row: PortProxyRuleItem, newVal: boolean) {
  switchLoadingMap.value[row.id] = true;
  try {
    await setPortProxyEnabled(row.id, newVal);
    message(
      newVal
        ? `已启用并写入系统：${row.listenAddress}:${row.listenPort}`
        : `已停用并从系统移除：${row.listenAddress}:${row.listenPort}`,
      { type: "success" }
    );
    await onSearch();
  } catch {
    row.isEnabled = !newVal;
  } finally {
    switchLoadingMap.value[row.id] = false;
  }
}

async function handleApplyOne(row: PortProxyRuleItem) {
  rowActionLoading.value[row.id] = true;
  try {
    await applyPortProxyRule(row.id);
    message(`已将规则「${row.name}」同步到 Windows 系统`, { type: "success" });
    await onSearch();
  } finally {
    rowActionLoading.value[row.id] = false;
  }
}

async function handleTestOne(row: PortProxyRuleItem) {
  rowActionLoading.value[row.id] = true;
  try {
    const res = await testPortProxyConnectivity({
      host: row.connectAddress,
      port: row.connectPort,
      timeoutMs: 3000
    });
    message(
      `${row.connectAddress}:${row.connectPort} -> ${res.data.message}`,
      { type: res.data.isReachable ? "success" : "error" }
    );
  } finally {
    rowActionLoading.value[row.id] = false;
  }
}

async function handleCopyCommand(row: PortProxyRuleItem) {
  const cmdText = `${row.addCommand}\n${row.deleteCommand}`;
  try {
    await navigator.clipboard.writeText(row.addCommand);
    message("已复制 netsh add 命令到剪贴板", { type: "success" });
  } catch {
    ElMessageBox.alert(cmdText, "Netsh 命令", { confirmButtonText: "关闭" });
  }
}

async function handleDeleteOne(row: PortProxyRuleItem) {
  await deletePortProxy([row.id]);
  message(`已删除规则「${row.name}」`, { type: "success" });
  await Promise.all([onSearch(), loadMeta()]);
}

async function handleBatchDelete() {
  if (!selectedIds.value.length) return;
  await ElMessageBox.confirm(
    `确认删除选中的 ${selectedIds.value.length} 条转发规则？删除后同时会从 Windows netsh 移除生效规则。`,
    "批量删除确认",
    { type: "warning", confirmButtonText: "确认删除", cancelButtonText: "取消" }
  );
  batchLoading.value = true;
  try {
    await deletePortProxy(selectedIds.value);
    message(`成功删除 ${selectedIds.value.length} 条规则`, { type: "success" });
    selectedIds.value = [];
    await Promise.all([onSearch(), loadMeta()]);
  } finally {
    batchLoading.value = false;
  }
}

async function handleApplyAll() {
  await ElMessageBox.confirm(
    "将数据库中所有“已启用”的规则重新执行 netsh add 写入 Windows 系统，确认继续？",
    "一键同步到系统",
    { type: "info", confirmButtonText: "开始同步", cancelButtonText: "取消" }
  );
  batchLoading.value = true;
  try {
    const res = await applyAllEnabledRules();
    const { totalCount, successCount, failedCount } = res.data;
    message(
      `同步完成：共 ${totalCount} 条，成功 ${successCount} 条，失败 ${failedCount} 条`,
      { type: failedCount === 0 ? "success" : "warning" }
    );
    await onSearch();
  } finally {
    batchLoading.value = false;
  }
}

async function handleImportFromSystem() {
  batchLoading.value = true;
  try {
    const res = await importSystemPortProxyRules();
    message(
      `系统扫描 ${res.data.totalSystemCount} 条，新导入 ${res.data.importedCount} 条，跳过已存在 ${res.data.skippedCount} 条`,
      { type: "success" }
    );
    await Promise.all([onSearch(), loadMeta()]);
  } finally {
    batchLoading.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadMeta(), onSearch()]);
});
</script>

<template>
  <div class="main">
    <el-alert
      v-if="hostInfo && !hostInfo.isAdministrator"
      class="mb-3"
      title="当前服务端非管理员权限运行：新增启用/修改/删除系统 netsh 规则时可能被 Windows 拒绝，建议以管理员身份启动后端服务（新建时取消“立即启用”可先仅保存至数据库）。"
      type="warning"
      show-icon
      :closable="false"
    />

    <el-form
      ref="searchFormRef"
      :inline="true"
      :model="queryForm"
      class="search-form bg-bg_color w-[99/100] pl-6 pt-[12px] overflow-auto"
    >
      <el-form-item label="关键词：" prop="keyword">
        <el-input
          v-model="queryForm.keyword"
          placeholder="名称 / IP / 备注"
          clearable
          class="!w-[190px]"
          @keyup.enter="onSearch"
        />
      </el-form-item>
      <el-form-item label="分组：" prop="groupName">
        <el-select
          v-model="queryForm.groupName"
          placeholder="全部分组"
          clearable
          class="!w-[140px]"
        >
          <el-option
            v-for="g in groupOptions"
            :key="g"
            :label="g"
            :value="g"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="类型：" prop="proxyType">
        <el-select
          v-model="queryForm.proxyType"
          placeholder="全部类型"
          clearable
          class="!w-[120px]"
        >
          <el-option label="v4tov4" value="v4tov4" />
          <el-option label="v4tov6" value="v4tov6" />
          <el-option label="v6tov4" value="v6tov4" />
          <el-option label="v6tov6" value="v6tov6" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态：" prop="isEnabled">
        <el-select
          v-model="queryForm.isEnabled"
          placeholder="全部"
          clearable
          class="!w-[110px]"
        >
          <el-option label="已启用" :value="true" />
          <el-option label="已停用" :value="false" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          :icon="useRenderIcon('ri:search-line')"
          :loading="loading"
          @click="onSearch"
        >
          搜索
        </el-button>
        <el-button :icon="useRenderIcon(Refresh)" @click="resetSearch">
          重置
        </el-button>
      </el-form-item>
    </el-form>

    <PureTableBar
      title="Windows Netsh 端口转发规则管理"
      :columns="columns"
      @refresh="onSearch"
    >
      <template #buttons>
        <el-button
          type="primary"
          :icon="useRenderIcon(AddFill)"
          @click="openDialog('新增')"
        >
          新增规则
        </el-button>
        <el-button
          type="success"
          plain
          :loading="batchLoading"
          :icon="useRenderIcon('ri:refresh-line')"
          @click="handleApplyAll"
        >
          一键同步到系统
        </el-button>
        <el-button
          type="warning"
          plain
          :loading="batchLoading"
          :icon="useRenderIcon('ri:download-cloud-2-line')"
          @click="handleImportFromSystem"
        >
          从系统导入
        </el-button>
        <el-button
          type="danger"
          plain
          :disabled="!selectedIds.length"
          :loading="batchLoading"
          :icon="useRenderIcon(Delete)"
          @click="handleBatchDelete"
        >
          批量删除
        </el-button>
      </template>

      <template #default="{ size, dynamicColumns }">
        <pure-table
          align-whole="center"
          showOverflowTooltip
          table-layout="auto"
          :loading="loading"
          :size="size"
          adaptive
          :adaptiveConfig="{ offsetBottom: 108 }"
          :data="dataList"
          :columns="dynamicColumns"
          :pagination="{ ...pagination, size }"
          :header-cell-style="{
            background: 'var(--el-fill-color-light)',
            color: 'var(--el-text-color-primary)'
          }"
          @selection-change="handleSelectionChange"
          @page-size-change="handleSizeChange"
          @page-current-change="handleCurrentChange"
        >
          <template #name="{ row }">
            <div class="flex items-center justify-center gap-1.5">
              <span class="font-medium">{{ row.name }}</span>
              <el-tag v-if="row.groupName" size="small" type="info" effect="plain">
                {{ row.groupName }}
              </el-tag>
            </div>
          </template>

          <template #proxyType="{ row }">
            <el-tag size="small" effect="plain">{{ row.proxyType }}</el-tag>
          </template>

          <template #listen="{ row }">
            <span class="font-mono text-xs px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
              {{ row.listenAddress }}:{{ row.listenPort }}
            </span>
          </template>

          <template #connect="{ row }">
            <span class="font-mono text-xs px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              {{ row.connectAddress }}:{{ row.connectPort }}
            </span>
          </template>

          <template #isEnabled="{ row }">
            <el-switch
              :model-value="row.isEnabled"
              :loading="switchLoadingMap[row.id]"
              inline-prompt
              active-text="启用"
              inactive-text="停用"
              @change="val => handleToggleEnable(row, Boolean(val))"
            />
          </template>

          <template #syncStatus="{ row }">
            <el-tooltip
              :content="
                row.syncStatus === 'Mismatch'
                  ? `系统实际转发至 ${row.systemConnectAddress}:${row.systemConnectPort}`
                  : syncStatusConfig[row.syncStatus as PortProxySyncStatus]?.tip
              "
              placement="top"
            >
              <el-tag
                size="small"
                :type="
                  syncStatusConfig[row.syncStatus as PortProxySyncStatus]?.type ??
                  'info'
                "
              >
                {{
                  syncStatusConfig[row.syncStatus as PortProxySyncStatus]?.label ??
                  row.syncStatus
                }}
              </el-tag>
            </el-tooltip>
          </template>

          <template #operation="{ row }">
            <el-button
              class="reset-margin"
              link
              type="primary"
              :size="size"
              :icon="useRenderIcon(EditPen)"
              @click="openDialog('修改', row)"
            >
              编辑
            </el-button>
            <el-button
              class="reset-margin"
              link
              type="success"
              :size="size"
              :loading="rowActionLoading[row.id]"
              @click="handleApplyOne(row)"
            >
              同步
            </el-button>
            <el-button
              class="reset-margin"
              link
              type="warning"
              :size="size"
              :loading="rowActionLoading[row.id]"
              @click="handleTestOne(row)"
            >
              测通
            </el-button>
            <el-button
              class="reset-margin"
              link
              type="info"
              :size="size"
              @click="handleCopyCommand(row)"
            >
              命令
            </el-button>
            <el-popconfirm
              :title="`确认删除「${row.name}」并移除对应系统转发规则？`"
              @confirm="handleDeleteOne(row)"
            >
              <template #reference>
                <el-button
                  class="reset-margin"
                  link
                  type="danger"
                  :size="size"
                  :icon="useRenderIcon(Delete)"
                >
                  删除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>

<style scoped lang="scss">
.search-form {
  :deep(.el-form-item) {
    margin-bottom: 12px;
  }
}
</style>
