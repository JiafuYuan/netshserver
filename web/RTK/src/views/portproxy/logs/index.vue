<script setup lang="ts">
import { ref, reactive, onMounted, toRaw } from "vue";
import { ElMessageBox } from "element-plus";
import { message } from "@/utils/message";
import { PureTableBar } from "@/components/RePureTableBar";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import type { PaginationProps } from "@pureadmin/table";
import {
  getPortProxyLogs,
  clearPortProxyLogs,
  type PortProxyLogItem
} from "@/api/portproxy";

import Refresh from "@iconify-icons/ep/refresh";
import Delete from "@iconify-icons/ep/delete";

defineOptions({
  name: "PortProxyLogs"
});

const searchFormRef = ref();
const loading = ref(false);
const dataList = ref<PortProxyLogItem[]>([]);

const queryForm = reactive({
  action: "",
  keyword: "",
  isSuccess: undefined as boolean | undefined,
  skipCount: 1,
  maxResultCount: 20
});

const pagination = reactive<PaginationProps>({
  total: 0,
  pageSize: 20,
  currentPage: 1,
  background: true
});

const actionOptions = [
  { label: "新增 (Add)", value: "Add" },
  { label: "更新 (Update)", value: "Update" },
  { label: "删除 (Delete)", value: "Delete" },
  { label: "启用 (Enable)", value: "Enable" },
  { label: "停用 (Disable)", value: "Disable" },
  { label: "单条同步 (Apply)", value: "Apply" },
  { label: "全部同步 (ApplyAll)", value: "ApplyAll" },
  { label: "系统导入 (ImportFromSystem)", value: "ImportFromSystem" },
  { label: "移除系统规则 (DeleteSystemRule)", value: "DeleteSystemRule" }
];

const columns: TableColumnList = [
  { label: "执行时间", prop: "creationTime", width: 170 },
  { label: "操作类型", prop: "action", width: 135, slot: "action" },
  { label: "结果", width: 90, slot: "isSuccess" },
  { label: "退出码", prop: "exitCode", width: 80 },
  { label: "执行命令", prop: "command", minWidth: 320, slot: "command" },
  { label: "输出 / 错误信息", minWidth: 220, slot: "detail" },
  { label: "操作人", prop: "operatorName", width: 100 }
];

async function onSearch() {
  loading.value = true;
  try {
    const params: Record<string, any> = { ...toRaw(queryForm) };
    if (params.isSuccess === undefined || params.isSuccess === "") {
      delete params.isSuccess;
    }
    const res = await getPortProxyLogs(params);
    dataList.value = res.data.items;
    pagination.total = res.data.totalCount;
  } finally {
    loading.value = false;
  }
}

function resetSearch() {
  searchFormRef.value?.resetFields();
  queryForm.action = "";
  queryForm.keyword = "";
  queryForm.isSuccess = undefined;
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

async function handleClearAll() {
  await ElMessageBox.confirm("确认清空所有转发命令执行日志？", "清空日志", {
    type: "warning",
    confirmButtonText: "确认清空",
    cancelButtonText: "取消"
  });
  await clearPortProxyLogs();
  message("已清空所有执行日志", { type: "success" });
  onSearch();
}

async function copyCmd(cmd: string) {
  try {
    await navigator.clipboard.writeText(cmd);
    message("命令已复制", { type: "success" });
  } catch {
    message("复制失败", { type: "warning" });
  }
}

onMounted(() => {
  onSearch();
});
</script>

<template>
  <div class="main">
    <el-form
      ref="searchFormRef"
      :inline="true"
      :model="queryForm"
      class="search-form bg-bg_color w-[99/100] pl-6 pt-[12px] overflow-auto"
    >
      <el-form-item label="操作类型：" prop="action">
        <el-select
          v-model="queryForm.action"
          placeholder="全部类型"
          clearable
          class="!w-[190px]"
        >
          <el-option
            v-for="item in actionOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="执行结果：" prop="isSuccess">
        <el-select
          v-model="queryForm.isSuccess"
          placeholder="全部"
          clearable
          class="!w-[110px]"
        >
          <el-option label="成功" :value="true" />
          <el-option label="失败" :value="false" />
        </el-select>
      </el-form-item>
      <el-form-item label="关键词：" prop="keyword">
        <el-input
          v-model="queryForm.keyword"
          placeholder="命令 / 输出 / 操作人"
          clearable
          class="!w-[200px]"
          @keyup.enter="onSearch"
        />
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

    <PureTableBar title="Netsh 命令执行日志" :columns="columns" @refresh="onSearch">
      <template #buttons>
        <el-button
          type="danger"
          plain
          :icon="useRenderIcon(Delete)"
          @click="handleClearAll"
        >
          清空日志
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
          @page-size-change="handleSizeChange"
          @page-current-change="handleCurrentChange"
        >
          <template #action="{ row }">
            <el-tag size="small" effect="plain">{{ row.action }}</el-tag>
          </template>
          <template #isSuccess="{ row }">
            <el-tag size="small" :type="row.isSuccess ? 'success' : 'danger'">
              {{ row.isSuccess ? "成功" : "失败" }}
            </el-tag>
          </template>
          <template #command="{ row }">
            <span
              class="font-mono text-xs cursor-pointer hover:text-primary"
              title="点击复制命令"
              @click="copyCmd(row.command)"
            >
              {{ row.command }}
            </span>
          </template>
          <template #detail="{ row }">
            <span v-if="row.errorMessage" class="text-red-500 text-xs">
              {{ row.errorMessage }}
            </span>
            <span v-else class="text-gray-500 text-xs">
              {{ row.output || "OK" }}
            </span>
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
