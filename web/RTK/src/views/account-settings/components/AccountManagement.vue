<script setup lang="ts">
import { ref, reactive, toRaw } from "vue";
import { message } from "@/utils/message";
import { deviceDetection } from "@pureadmin/utils";
import type { FormRules } from "element-plus";
import { updateUserPwd } from "@/api/system/user";
defineOptions({
  name: "AccountManagement"
});

const form = ref({
  oldPassword: "",
  newPassword: "",
  surePassword: ""
});
const pswDialogVisible = ref(false);
// 验证确认密码是否匹配
const validateConfirmPassword = (rule, value, callback) => {
  if (value !== form.value.newPassword) {
    callback(new Error("两次输入的密码不一致"));
  } else {
    callback();
  }
};
// 密码强度验证
const validatePasswordStrength = (rule, value, callback) => {
  if (!value) {
    return callback(new Error("请输入密码"));
  }

  // 至少包含数字、字母和特殊字符
  const hasNumber = /\d/.test(value);
  const hasLetter = /[a-zA-Z]/.test(value);
  const hasSpecialChar = /[!@#$%^&*]/.test(value);

  if (value.length < 8) {
    callback(new Error("密码长度至少8位"));
  } else if (!hasNumber || !hasLetter || !hasSpecialChar) {
    callback(new Error("密码需包含数字、字母和特殊字符"));
  } else {
    callback();
  }
};

const formRules = reactive(<FormRules>{
  oldPassword: [{ required: true, message: "请输入当前密码", trigger: "blur" }],
  newPassword: [
    { required: true, message: "请输入新密码", trigger: "blur" },
    { validator: validatePasswordStrength, trigger: "blur" }
  ],
  surePassword: [
    { required: true, message: "请确认新密码", trigger: "blur" },
    { validator: validateConfirmPassword, trigger: "blur" }
  ]
});

const list = ref([
  {
    title: "账户密码",
    illustrate: "当前密码强度：强",
    button: "修改"
  }
  // {
  //   title: "密保手机",
  //   illustrate: "已经绑定手机：158****6789",
  //   button: "修改"
  // },
  // {
  //   title: "密保问题",
  //   illustrate: "未设置密保问题，密保问题可有效保护账户安全",
  //   button: "修改"
  // },
  // {
  //   title: "备用邮箱",
  //   illustrate: "已绑定邮箱：pure***@163.com",
  //   button: "修改"
  // }
]);

function onClick(item) {
  switch (item.title) {
    case "账户密码":
      pswDialogVisible.value = true;
      break;
  }
}

function onEditPsw() {
  updateUserPwd(form.value.oldPassword, form.value.newPassword)
    .then(res => {
      if (res.data) {
        pswDialogVisible.value = false;
        message("密码更改成功", { type: "success" });
      } else {
        message("密码更改失败", { type: "error", duration: 3500 });
      }
    })
    .catch(() => {
      message("密码更改失败", { type: "error", duration: 3500 });
    });
}
</script>

<template>
  <div
    :class="[
      'min-w-[180px]',
      deviceDetection() ? 'max-w-[100%]' : 'max-w-[70%]'
    ]"
  >
    <h3 class="my-8">账户管理</h3>
    <div v-for="(item, index) in list" :key="index">
      <div class="flex items-center">
        <div class="flex-1">
          <p>{{ item.title }}</p>
          <el-text class="mx-1" type="info">{{ item.illustrate }}</el-text>
        </div>
        <el-button type="primary" text @click="onClick(item)">
          {{ item.button }}
        </el-button>
      </div>
      <el-divider />
    </div>
    <el-dialog v-model="pswDialogVisible" title="修改密码" width="50%">
      <el-form :model="form" :rules="formRules" label-width="120px">
        <el-form-item label="当前密码" prop="oldPassword">
          <el-input type="password" v-model="form.oldPassword" />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input type="password" v-model="form.newPassword" />
        </el-form-item>
        <el-form-item label="确认密码" prop="surePassword">
          <el-input type="password" v-model="form.surePassword" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onEditPsw">确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.el-divider--horizontal {
  border-top: 0.1px var(--el-border-color) var(--el-border-style);
}
</style>
