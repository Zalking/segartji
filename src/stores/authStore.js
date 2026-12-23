import { computed, ref } from "vue";
import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("segartji_auth_token") || "");
  const user = ref(null);
  const isAuthenticated = computed(() => Boolean(token.value));

  const setSession = (payload) => {
    token.value = payload?.token || "";
    user.value = payload?.user || null;
    if (token.value) localStorage.setItem("segartji_auth_token", token.value);
  };

  const logout = () => {
    token.value = "";
    user.value = null;
    localStorage.removeItem("segartji_auth_token");
  };

  return { token, user, isAuthenticated, setSession, logout };
});
