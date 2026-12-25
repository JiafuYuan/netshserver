<script setup lang="ts">
import { onMounted, ref } from "vue";
import { getTopMenu } from "@/router/utils";
import { useNav } from "@/layout/hooks/useNav";

defineProps({
  collapse: Boolean
});

const { VITE_PUBLIC_PATH } = import.meta.env;
const logoUrl = ref(`${VITE_PUBLIC_PATH}logo.svg`);
const { title, setTitle } = useNav();
const platTitle = ref("");

onMounted(() => {
  platTitle.value = title.value;
  setTitle(platTitle.value);
});
</script>

<template>
  <div class="sidebar-logo-container" :class="{ collapses: collapse }">
    <transition name="sidebarLogoFade">
      <router-link
        v-if="collapse"
        key="collapse"
        :title="platTitle"
        class="sidebar-logo-link"
        :to="getTopMenu()?.path ?? '/'"
      >
        <img :src="logoUrl" alt="logo" />
        <span class="sidebar-title">{{ platTitle }}</span>
      </router-link>
      <router-link
        v-else
        key="expand"
        :title="platTitle"
        class="sidebar-logo-link"
        :to="getTopMenu()?.path ?? '/'"
      >
        <img :src="logoUrl" alt="logo" />
        <span class="sidebar-title">{{ platTitle }}</span>
      </router-link>
    </transition>
  </div>
</template>

<style lang="scss" scoped>
.sidebar-logo-container {
  position: relative;
  width: 100%;
  height: 48px;
  overflow: hidden;

  .sidebar-logo-link {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    height: 100%;
    padding-left: 10px;

    img {
      display: inline-block;
      height: 32px;
    }

    .sidebar-title {
      display: inline-block;
      height: 32px;
      margin: 2px 0 0 12px;
      overflow: hidden;
      font-size: 16px;
      font-weight: 600;
      line-height: 32px;
      color: $subMenuActiveText;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
}
</style>
