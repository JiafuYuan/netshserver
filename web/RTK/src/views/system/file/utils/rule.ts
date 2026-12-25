import { reactive } from "vue";
import type { FormRules } from "element-plus";

/** 自定义表单规则校验 */
export const formRules = reactive(<FormRules>{
  fileName: [{ required: true, message: "文件名称为必填项", trigger: "blur" }],
  file: [{ required: true, message: "请上传文件", trigger: "change" }]
});
