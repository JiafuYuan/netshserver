import dayjs from "dayjs";
import editForm from "../form.vue";
import axios from "axios";
import { message } from "@/utils/message";
import { ElMessageBox } from "element-plus";
import { usePublicHooks } from "../../hooks";
import { transformI18n } from "@/plugins/i18n";
import { addDialog } from "@/components/ReDialog";
import type { FormItemProps } from "../utils/types";
import type { PaginationProps } from "@pureadmin/table";
import { getKeyList, deviceDetection } from "@pureadmin/utils";
import { useServerStoreHook } from "@/store/modules/server";

import {
  getFileRecords,
  getFile,
  addFileRecord,
  updateFile,
  changeFileStatus,
  delFile,
  downloadFile
} from "@/api/system/file";

import {
  type Ref,
  reactive,
  ref,
  onMounted,
  h,
  toRaw,
  watch,
  nextTick
} from "vue";

export function useFile(treeRef: Ref) {
  const form = reactive<any>({
    filter: "",
    tag: "",
    skipCount: 1,
    maxResultCount: 10
  });
  const curRow = ref();
  const formRef = ref();
  const dataList = ref([]);
  const isShow = ref(false);
  const loading = ref(false);
  const switchLoadMap = ref({});
  const isExpandAll = ref(false);
  const isSelectAll = ref(false);
  const { switchStyle } = usePublicHooks();
  const pagination = reactive<PaginationProps>({
    total: 0,
    pageSize: 10,
    currentPage: 1,
    background: true
  });
  const columns: TableColumnList = [
    {
      label: "序号",
      width: 60,
      cellRenderer: scope => (
        <span>
          {(pagination.currentPage - 1) * pagination.pageSize +
            scope.$index +
            1}
        </span>
      )
    },
    {
      label: "文件名称",
      prop: "fileName",
      minWidth: 150
    },
    {
      label: "扩展名",
      prop: "fileExtension"
    },
    {
      label: "类型",
      prop: "fileType",
      minWidth: 150
    },
    {
      label: "大小(M)",
      prop: "fileSize",
      formatter: ({ fileSize }) =>
        fileSize.toFixed(2)
    },
    {
      label: "版本",
      prop: "version"
    },
    {
      label: "标签",
      prop: "tag"
    },
    {
      label: "状态",
      cellRenderer: scope => (
        <el-switch
          size={scope.props.size === "small" ? "small" : "default"}
          loading={switchLoadMap.value[scope.index]?.loading}
          v-model={scope.row.isActive}
          active-value={true}
          inactive-value={false}
          active-text="已启用"
          inactive-text="已停用"
          inline-prompt
          style={switchStyle.value}
          onChange={() => onChange(scope as any)}
        />
      )
    },
    {
      label: "备注",
      prop: "remark"
    },
    {
      sortable: "custom",
      label: "创建时间",
      prop: "creationTime",
      minWidth: 160,
      formatter: ({ creationTime }) =>
        dayjs(creationTime).format("YYYY-MM-DD HH:mm:ss")
    },
    {
      label: "操作",
      fixed: "right",
      width: 210,
      slot: "operation"
    }
  ];

  async function onChange({ row, index }) {
    ElMessageBox.confirm(
      `确认要<strong>${
        row.isActive === false ? "停用" : "启用"
      }</strong><strong style='color:var(--el-color-primary)'>${
        row.fileName
      }</strong>吗?`,
      "系统提示",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        dangerouslyUseHTMLString: true,
        draggable: true
      }
    )
      .then(async () => {
        switchLoadMap.value[index] = Object.assign(
          {},
          switchLoadMap.value[index],
          {
            loading: true
          }
        );

        await changeFileStatus({ id: row.id });

        switchLoadMap.value[index] = Object.assign(
          {},
          switchLoadMap.value[index],
          {
            loading: false
          }
        );
        message(
          `已${row.isActive === false ? "停用" : "启用"}${row.fileName}`,
          {
            type: "success"
          }
        );
      })
      .catch(() => {
        row.isActive === false ? (row.isActive = true) : (row.isActive = false);
      });
  }

  async function handleDelete(row) {
    await delFile(row.id);
    message(`您删除了文件名称为${row.fileName}的这条数据`, { type: "success" });
    onSearch();
  }

  function handleDownload(row: any) {
    message(`正在下载，请稍后...`, { type: "info" });
    axios
      .get(useServerStoreHook().getBaseUrl + row.downloadPath, {
        responseType: "blob"
      })
      .then((res: any) => {
        const blob = new Blob([res.data], {
          type: row.fileType
        });
        const downloadElement = document.createElement("a");
        const href = window.URL.createObjectURL(blob);
        const filename = `${row.fileName}.${row.fileExtension}`;
        downloadElement.style.display = "none";
        downloadElement.href = href;
        downloadElement.download = filename; // 下载后文件名
        document.body.appendChild(downloadElement);
        downloadElement.click(); // 点击下载
        document.body.removeChild(downloadElement); // 下载完成移除元素
        window.URL.revokeObjectURL(href); // 释放掉blob对象
        message(`下载成功`, { type: "success", duration: 3500 });
      })
      .catch(err => {
        message(`下载失败`, { type: "error" });
        console.log(err);
      });
  }

  function handleSizeChange(val: number) {
    form.maxResultCount = val;
    pagination.pageSize = val;
    nextTick(() => {
      onSearch();
    });
  }

  function handleCurrentChange(val: number) {
    form.skipCount = val;
    pagination.currentPage = val;
    nextTick(() => {
      onSearch();
    });
  }

  function handleSortChange({ prop, order }) {
    form.sorting = `${prop} ${order === "ascending" ? "ASC" : "DESC"}`;
    onSearch();
  }

  async function onSearch() {
    loading.value = true;
    const { data } = await getFileRecords(toRaw(form));
    dataList.value = data.items;
    pagination.total = data.totalCount;
    loading.value = false;
  }
  const resetForm = formEl => {
    if (!formEl) return;
    formEl.resetFields();
    onSearch();
  };

  async function openDialog(title = "新增", row?: FormItemProps) {
    let data: any = null;
    if (title == "修改") {
      const response = await getFile(row?.id);
      data = response.data;
    }
    addDialog({
      title: `${title}文件`,
      props: {
        formInline: {
          id: row?.id ?? "",
          fileName: row?.fileName ?? "",
          fileType: row?.fileType ?? "",
          fileSize: row?.fileSize ?? "",
          fileExtension: row?.fileExtension ?? "",
          fileGuidName: data?.fileGuidName ?? "",
          tag: row?.tag ?? "",
          remark: row?.remark ?? "",
          isActive: row?.isActive ?? true,
          isAuthorization: row?.isAuthorization ?? true
        }
      },
      width: "40%",
      draggable: true,
      fullscreen: deviceDetection(),
      fullscreenIcon: true,
      closeOnClickModal: false,
      contentRenderer: () => h(editForm, { ref: formRef }),
      beforeSure: (done, { options }) => {
        const FormRef = formRef.value.getRef();
        const curData = options.props.formInline as FormItemProps;
        function chores() {
          message(`您${title}了文件名称为${curData.fileName}的这条数据`, {
            type: "success"
          });
          done(); // 关闭弹框
          onSearch(); // 刷新表格数据
        }
        FormRef.validate(async valid => {
          if (valid) {
            // 表单规则校验通过
            if (title === "新增") {
              // 实际开发先调用新增接口，再进行下面操作
              await addFileRecord(curData);
              chores();
            } else {
              // 实际开发先调用修改接口，再进行下面操作
              await updateFile(curData);
              chores();
            }
          }
        });
      }
    });
  }

  /** 高亮当前权限选中行 */
  function rowStyle({ row: { id } }) {
    return {
      cursor: "pointer",
      background: id === curRow.value?.id ? "var(--el-fill-color-light)" : ""
    };
  }

  onMounted(async () => {
    // onSearch();
  });

  return {
    form,
    isShow,
    curRow,
    loading,
    columns,
    rowStyle,
    dataList,
    pagination,
    isExpandAll,
    isSelectAll,
    onSearch,
    resetForm,
    openDialog,
    handleDownload,
    handleDelete,
    transformI18n,
    handleSortChange,
    handleSizeChange,
    handleCurrentChange
  };
}
