import { defineStore } from "pinia";
import { store } from "../utils";

export const useServerStore = defineStore({
  id: "server",
  state: () => ({
    apiBaseUrl: import.meta.env.VITE_APP_BASE_API,
    baseUrl: import.meta.env.VITE_APP_BASE,
    socketUrl: import.meta.env.VITE_APP_BASE_WS
  }),
  getters: {
    getApiBaseUrl(state) {
      return state.apiBaseUrl;
    },
    getBaseUrl(state) {
      return state.baseUrl;
    },
    getSocketUrl(state) {
      return state.socketUrl;
    }
  },
  actions: {
    setApiBaseUrl(apiBaseUrl: string) {
      this.apiBaseUrl = apiBaseUrl;
    },
    setBaseUrl(baseUrl: string) {
      this.baseUrl = baseUrl;
    },
    setSocketUrl(socketUrl: string) {
      this.socketUrl = socketUrl;
    }
  }
});

export function useServerStoreHook() {
  return useServerStore(store);
}
