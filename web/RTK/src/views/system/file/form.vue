<script setup lang="ts">
import { ref, reactive } from "vue";
import type { FormInstance, FormRules, UploadProps } from "element-plus";
import { ElMessage, ElMessageBox } from "element-plus";
import { formRules } from "./utils/rule";
import { FormProps } from "./utils/types";
import { useServerStoreHook } from "@/store/modules/server";
import { getToken } from "@/utils/auth";
import { genFileId } from "element-plus";
const props = withDefaults(defineProps<FormProps>(), {
  formInline: () => ({
    id: "",
    file: [],
    fileName: "",
    fileType: "",
    fileSize: "",
    fileExtension: "",
    fileGuidName: "",
    tag: "",
    isActive: true,
    isAuthorization: true
  })
});

const ruleFormRef = ref();
const newFormInline = ref(props.formInline);
const fileList = ref([]);
if (newFormInline.value.id) {
  newFormInline.value.file = newFormInline.value.fileName
}
const handleFileRemove: UploadProps["onRemove"] = (file, uploadFiles) => {
  newFormInline.value.fileName = "";
  newFormInline.value.file = [];
  fileList.value = [];
};

const upload = ref<any>();

const handleExceed: UploadProps["onExceed"] = files => {
  upload.value!.clearFiles();
  const file = files[0];
  file.uid = genFileId();
  upload.value!.handleStart(file);
};

function handleError(error, uploadFile, uploadFiles) {
  ElMessage.warning("上传失败");
}

function onSuccess(res, file) {
  const fileInfo = file.name.split(".");
  const name = fileInfo[0];
  const extension = fileInfo[fileInfo.length - 1];
  newFormInline.value.fileType = file.raw.type;
  newFormInline.value.fileName = name;
  newFormInline.value.fileSize = file.size / 1024 / 1024;
  newFormInline.value.fileExtension = extension;
  newFormInline.value.fileGuidName = res;

}

const handleChange = file => {
  newFormInline.value.file = file;
};

function getRef() {
  return ruleFormRef.value;
}

defineExpose({ getRef });
</script>

<template>
  <el-form
    ref="ruleFormRef"
    :model="newFormInline"
    :rules="formRules"
    label-width="82px"
  >
    <el-form-item label="文件" prop="file">
      <el-upload
        v-model:file-list="fileList"
        ref="upload"
        name="input"
        :on-success="onSuccess"
        :on-remove="handleFileRemove"
        :limit="1"
        :headers="{ Authorization: 'Bearer ' + getToken().accessToken }"
        :action="useServerStoreHook().getApiBaseUrl + '/fileRecord/uploadFile'"
        :on-exceed="handleExceed"
        :on-change="handleChange"
        :on-error="handleError"
      >
        <template #trigger>
          <el-button type="primary">上传文件</el-button>
        </template>
        <template #tip>
          <div class="el-upload__tip text-red">
            只允许添加一个文件，新文件将覆盖旧文件
          </div>
        </template>
      </el-upload>
    </el-form-item>

    <el-form-item label="文件名" prop="fileName">
      <el-input
        v-model="newFormInline.fileName"
        clearable
        placeholder="请输入文件名"
      />
    </el-form-item>
    <el-form-item label="版本" prop="version">
      <el-input v-model="newFormInline.version" placeholder="请输入版本" />
    </el-form-item>
    <el-form-item label="标签">
      <el-input v-model="newFormInline.tag" placeholder="请输入标签" />
    </el-form-item>
    <el-form-item label="备注">
      <el-input v-model="newFormInline.remark" placeholder="请输入备注" />
    </el-form-item>
  </el-form>
</template>
