import dayjs from "dayjs";
import { message } from "@/utils/message";
import { getKeyList } from "@pureadmin/utils";
import { usePublicHooks } from "@/views/system/hooks";
import type { PaginationProps } from "@pureadmin/table";
import { type Ref, reactive, ref, onMounted, toRaw, nextTick } from "vue";
import {
  getOperLoglist,
  exportOperLoglist,
  downloadFile
} from "@/api/log/operLog";
import { addDialog } from "@/components/ReDialog/index";
import Detail from "./detail.vue";
import { getDefaultTime } from "../utils";

export function useRole(tableRef: Ref) {
  const form = reactive({
    operUser: "",
    creationTime: getDefaultTime(),
    skipCount: 1,
    maxResultCount: 10
  });
  const dataList = ref([]);
  const loading = ref(false);
  const selectedNum = ref(0);
  const { tagStyle } = usePublicHooks();

  const pagination = reactive<PaginationProps>({
    total: 0,
    pageSize: 10,
    currentPage: 1,
    background: true
  });
  const columns: TableColumnList = [
    // {
    //   label: "勾选列", // 如果需要表格多选，此处label必须设置
    //   type: "selection",
    //   fixed: "left",
    //   reserveSelection: true // 数据刷新后保留选项
    // },
    {
      label: "序号",
      width: 80,
      cellRenderer: scope => (
        <span>
          {(pagination.currentPage - 1) * pagination.pageSize +
            scope.$index +
            1}
        </span>
      )
    },
    {
      label: "操作人员",
      prop: "operUser",
      minWidth: 100
    },
    {
      label: "所属模块",
      prop: "title",
      minWidth: 140
    },
    {
      label: "操作类型",
      prop: "operType",
      minWidth: 100,
      cellRenderer: ({ row, props }) => (
        <el-tag size={props.size} style={tagStyle.value(1)}>
          {row.operType}
        </el-tag>
      )
    },
    {
      label: "操作 IP",
      prop: "operIp",
      minWidth: 100
    },
    {
      label: "操作地点",
      prop: "operLocation",
      minWidth: 140
    },
    {
      label: "操作状态",
      prop: "status",
      minWidth: 100,
      cellRenderer: ({ props }) => (
        <el-tag size={props.size} style={tagStyle.value(1)}>
          {1 === 1 ? "成功" : "失败"}
        </el-tag>
      )
    },
    {
      label: "操作时间",
      prop: "creationTime",
      minWidth: 180,
      formatter: ({ creationTime }) =>
        dayjs(creationTime).format("YYYY-MM-DD HH:mm:ss")
    },
    {
      label: "操作",
      fixed: "right",
      slot: "operation"
    }
  ];

  function handleSizeChange(val: number) {
    console.log(`${val} items per page`);
    form.maxResultCount = val;
    pagination.pageSize = val;
    nextTick(() => {
      onSearch();
    });
  }

  function handleCurrentChange(val: number) {
    console.log(`current page: ${val}`);
    form.skipCount = val;
    pagination.currentPage = val;
    nextTick(() => {
      onSearch();
    });
  }

  /** 当CheckBox选择项发生变化时会触发该事件 */
  function handleSelectionChange(val) {
    selectedNum.value = val.length;
    // 重置表格高度
    tableRef.value.setAdaptive();
  }

  /** 取消选择 */
  function onSelectionCancel() {
    selectedNum.value = 0;
    // 用于多选表格，清空用户的选择
    tableRef.value.getTableRef().clearSelection();
  }

  /** 批量删除 */
  function onbatchDel() {
    // 返回当前选中的行
    const curSelected = tableRef.value.getTableRef().getSelectionRows();
    // 接下来根据实际业务，通过选中行的某项数据，比如下面的id，调用接口进行批量删除
    message(`已删除序号为 ${getKeyList(curSelected, "id")} 的数据`, {
      type: "success"
    });
    tableRef.value.getTableRef().clearSelection();
    onSearch();
  }

  /** 清空日志 */
  function clearAll() {
    // 根据实际业务，调用接口删除所有日志数据
    message("已删除所有日志数据", {
      type: "success"
    });
    onSearch();
  }

  async function onSearch() {
    loading.value = true;
    const { data } = await getOperLoglist(
      toRaw({
        ...form,
        startTime: form.creationTime ? form.creationTime[0] : "",
        endTime: form.creationTime ? form.creationTime[1] : ""
      })
    );
    dataList.value = data.items;
    pagination.total = data.totalCount;
    loading.value = false;
  }

  const resetForm = formEl => {
    if (!formEl) return;
    formEl.resetFields();
    onSearch();
  };

  const exportExcel = async () => {
    message("正在导出", {
      type: "info"
    });
    const result: any = (
      await exportOperLoglist(
        toRaw({
          ...form,
          startTime: form.creationTime ? form.creationTime[0] : "",
          endTime: form.creationTime ? form.creationTime[1] : ""
        })
      )
    ).data;
    const data = (await downloadFile({ fileName: result.fileName })).data;
    const blob = new Blob([data], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
    const downloadElement = document.createElement("a");
    const href = window.URL.createObjectURL(blob);
    const filename = "审计日志";
    downloadElement.style.display = "none";
    downloadElement.href = href;
    downloadElement.download = filename; // 下载后文件名
    document.body.appendChild(downloadElement);
    downloadElement.click(); // 点击下载
    document.body.removeChild(downloadElement); // 下载完成移除元素
    window.URL.revokeObjectURL(href); // 释放掉blob对象
    message("导出成功", {
      type: "success",
      duration: 3500
    });
  };

  function onDetail(row) {
    addDialog({
      title: "操作日志详情",
      fullscreen: true,
      hideFooter: true,
      contentRenderer: () => Detail,
      props: {
        data: [row]
      }
    });
  }

  onMounted(() => {
    // onSearch();
  });

  return {
    form,
    loading,
    columns,
    dataList,
    pagination,
    selectedNum,
    onDetail,
    exportExcel,
    onSearch,
    clearAll,
    resetForm,
    onbatchDel,
    handleSizeChange,
    onSelectionCancel,
    handleCurrentChange,
    handleSelectionChange
  };
}
