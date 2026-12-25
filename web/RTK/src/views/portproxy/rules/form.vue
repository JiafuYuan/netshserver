<script setup lang="ts">
import { ref, computed } from "vue";
import type { FormInstance, FormRules } from "element-plus";
import { message } from "@/utils/message";
import {
  testPortProxyConnectivity,
  type PortProxyRuleFormModel,
  type HostLocalAddress
} from "@/api/portproxy";

const props = defineProps<{
  formInline: PortProxyRuleFormModel;
  localAddresses: HostLocalAddress[];
  groupOptions: string[];
}>();

const ruleFormRef = ref<FormInstance>();
const formData = ref<PortProxyRuleFormModel>(props.formInline);
const testing = ref(false);
const testResult = ref<{ reachable: boolean; text: string } | null>(null);

const formRules: FormRules = {
  name: [{ required: true, message: "请输入规则名称", trigger: "blur" }],
  proxyType: [{ required: true, message: "请选择转发类型", trigger: "change" }],
  listenAddress: [
    { required: true, message: "请输入或选择监听地址", trigger: "blur" }
  ],
  listenPort: [
    { required: true, message: "请输入监听端口", trigger: "blur" },
    {
      type: "number",
      min: 1,
      max: 65535,
      message: "端口范围为 1 ~ 65535",
      trigger: "blur"
    }
  ],
  connectAddress: [
    { required: true, message: "请输入目标连接地址", trigger: "blur" }
  ],
  connectPort: [
    { required: true, message: "请输入目标连接端口", trigger: "blur" },
    {
      type: "number",
      min: 1,
      max: 65535,
      message: "端口范围为 1 ~ 65535",
      trigger: "blur"
    }
  ]
};

const previewAddCommand = computed(() => {
  const f = formData.value;
  return `netsh interface portproxy add ${f.proxyType || "v4tov4"} listenaddress=${f.listenAddress || "<listenaddress>"} listenport=${f.listenPort || "<listenport>"} connectaddress=${f.connectAddress || "<connectaddress>"} connectport=${f.connectPort || "<connectport>"}`;
});

const previewDeleteCommand = computed(() => {
  const f = formData.value;
  return `netsh interface portproxy delete ${f.proxyType || "v4tov4"} listenaddress=${f.listenAddress || "<listenaddress>"} listenport=${f.listenPort || "<listenport>"}`;
});

async function handleTestConnectivity() {
  if (!formData.value.connectAddress || !formData.value.connectPort) {
    message("请先填写目标地址和目标端口", { type: "warning" });
    return;
  }
  testing.value = true;
  testResult.value = null;
  try {
    const res = await testPortProxyConnectivity({
      host: formData.value.connectAddress,
      port: Number(formData.value.connectPort),
      timeoutMs: 3000
    });
    testResult.value = {
      reachable: res.data.isReachable,
      text: res.data.message
    };
  } finally {
    testing.value = false;
  }
}

function getRef() {
  return ruleFormRef.value;
}

defineExpose({ getRef });
</script>

<template>
  <el-form
    ref="ruleFormRef"
    :model="formData"
    :rules="formRules"
    label-width="100px"
  >
    <el-row :gutter="16">
      <el-col :span="12">
        <el-form-item label="规则名称" prop="name">
          <el-input
            v-model="formData.name"
            placeholder="例如：内网服务映射"
            clearable
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="分组" prop="groupName">
          <el-select
            v-model="formData.groupName"
            placeholder="选择或输入分组名"
            filterable
            allow-create
            default-first-option
            clearable
            class="w-full"
          >
            <el-option
              v-for="g in groupOptions"
              :key="g"
              :label="g"
              :value="g"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <el-row :gutter="16">
      <el-col :span="12">
        <el-form-item label="转发类型" prop="proxyType">
          <el-select v-model="formData.proxyType" class="w-full">
            <el-option label="v4tov4 (IPv4 → IPv4)" value="v4tov4" />
            <el-option label="v4tov6 (IPv4 → IPv6)" value="v4tov6" />
            <el-option label="v6tov4 (IPv6 → IPv4)" value="v6tov4" />
            <el-option label="v6tov6 (IPv6 → IPv6)" value="v6tov6" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="立即启用" prop="isEnabled">
          <el-switch
            v-model="formData.isEnabled"
            inline-prompt
            active-text="启用"
            inactive-text="停用"
          />
          <span class="ml-2 text-xs text-gray-400">
            启用将立即写入 Windows netsh
          </span>
        </el-form-item>
      </el-col>
    </el-row>

    <el-divider content-position="left">监听配置（本机入口）</el-divider>

    <el-row :gutter="16">
      <el-col :span="14">
        <el-form-item label="监听地址" prop="listenAddress">
          <el-select
            v-model="formData.listenAddress"
            placeholder="选择本机 IP 或手动输入"
            filterable
            allow-create
            default-first-option
            class="w-full"
          >
            <el-option
              v-for="item in localAddresses"
              :key="item.address + item.interfaceName"
              :label="`${item.address} (${item.interfaceName})`"
              :value="item.address"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="10">
        <el-form-item label="监听端口" prop="listenPort">
          <el-input-number
            v-model="formData.listenPort"
            :min="1"
            :max="65535"
            controls-position="right"
            class="!w-full"
          />
        </el-form-item>
      </el-col>
    </el-row>

    <el-divider content-position="left">目标配置（转发去向）</el-divider>

    <el-row :gutter="16">
      <el-col :span="14">
        <el-form-item label="目标地址" prop="connectAddress">
          <el-input
            v-model="formData.connectAddress"
            placeholder="例如：192.168.30.115"
            clearable
          />
        </el-form-item>
      </el-col>
      <el-col :span="10">
        <el-form-item label="目标端口" prop="connectPort">
          <el-input-number
            v-model="formData.connectPort"
            :min="1"
            :max="65535"
            controls-position="right"
            class="!w-full"
          />
        </el-form-item>
      </el-col>
    </el-row>

    <el-form-item label="连通性检测">
      <div class="flex items-center gap-3 flex-wrap">
        <el-button
          size="small"
          type="primary"
          plain
          :loading="testing"
          @click="handleTestConnectivity"
        >
          测试目标 TCP 连通性
        </el-button>
        <el-tag
          v-if="testResult"
          :type="testResult.reachable ? 'success' : 'danger'"
          size="small"
        >
          {{ testResult.text }}
        </el-tag>
      </div>
    </el-form-item>

    <el-row :gutter="16">
      <el-col :span="12">
        <el-form-item label="排序号" prop="orderNum">
          <el-input-number
            v-model="formData.orderNum"
            :min="0"
            :max="9999"
            controls-position="right"
            class="!w-full"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="formData.remark"
            placeholder="可选备注说明"
            clearable
          />
        </el-form-item>
      </el-col>
    </el-row>

    <el-form-item label="命令预览">
      <div
        class="w-full p-2.5 rounded bg-gray-900 text-green-400 font-mono text-xs leading-5 break-all"
      >
        <div># 添加 / 更新：</div>
        <div>{{ previewAddCommand }}</div>
        <div class="mt-1 text-gray-400"># 删除：</div>
        <div class="text-amber-300">{{ previewDeleteCommand }}</div>
      </div>
    </el-form-item>
  </el-form>
</template>
