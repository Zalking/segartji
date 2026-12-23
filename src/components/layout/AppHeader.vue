<template>
  <header
    class="sticky top-0 z-50 bg-white transition duration-300"
    :class="scrolled ? 'border-b border-slate-200 shadow-sm' : 'border-b border-transparent'"
  >
    <div class="sg-container flex h-20 items-center gap-4 xl:gap-6">
      <RouterLink to="/" class="flex shrink-0 items-center gap-3" aria-label="Beranda Segartji">
        <div class="relative grid h-12 w-12 place-items-center rounded-[18px] bg-[#DCFCE7] text-[#14532D]">
          <Leaf :size="29" fill="currentColor" />
        </div>
        <div class="min-w-[150px] leading-tight">
          <div class="text-[26px] font-black tracking-tight text-[#14532D]">SEGARTJI</div>
          <div class="text-[11px] font-extrabold text-[#166534]">Fresh & Natural Tea</div>
        </div>
      </RouterLink>

      <nav class="hidden flex-1 items-center justify-center gap-5 xl:gap-8 lg:flex" aria-label="Navigasi utama">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="relative whitespace-nowrap py-7 text-[15px] font-semibold text-[#111827] transition duration-300 hover:text-[#166534]"
          active-class="text-[#166534] after:scale-x-100"
        >
          {{ item.label }}
          <span class="absolute bottom-4 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-[#166534] transition duration-300" />
        </RouterLink>
      </nav>

      <div class="ml-auto hidden shrink-0 items-center gap-2.5 md:flex xl:gap-3">
        <label class="relative hidden lg:block">
          <span class="sr-only">Cari minuman</span>
          <input
            v-model="search"
            class="h-11 w-[230px] rounded-full border border-slate-200 bg-white px-5 pr-12 text-sm outline-none transition focus:border-[#22C55E] xl:w-[270px]"
            placeholder="Cari minuman favoritmu..."
            type="search"
            @keyup.enter="goSearch"
          />
          <Search class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-900" :size="20" />
        </label>

        <RouterLink
          to="/cart"
          class="relative grid h-11 w-11 place-items-center rounded-full border border-transparent text-[#111827] transition hover:border-[#BBF7D0] hover:bg-[#DCFCE7]"
          aria-label="Buka keranjang"
        >
          <ShoppingCart :size="22" />
          <span
            v-if="cart.cartCount"
            class="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#166534] px-1 text-[10px] font-bold text-white"
          >
            {{ cart.cartCount }}
          </span>
        </RouterLink>

        <button class="relative grid h-11 w-11 place-items-center rounded-full border border-transparent text-[#111827] transition hover:border-[#BBF7D0] hover:bg-[#DCFCE7]" aria-label="Buka notifikasi">
          <Bell :size="22" />
          <span class="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#DC2626]" />
        </button>

        <RouterLink to="/login" class="grid h-11 w-[88px] place-items-center rounded-full border border-[#D8E6DE] bg-white text-sm font-bold text-[#14532D] transition hover:border-[#166534] hover:bg-[#DCFCE7]">
          Masuk
        </RouterLink>
        <RouterLink to="/register" class="grid h-11 w-[96px] place-items-center rounded-full bg-[#14532D] text-sm font-bold text-white shadow-sm transition hover:bg-[#166534] hover:shadow-md">
          Daftar
        </RouterLink>
      </div>

      <div class="ml-auto flex items-center gap-2 md:hidden">
        <RouterLink to="/cart" class="relative grid h-[42px] w-[42px] place-items-center rounded-full text-[#111827]" aria-label="Buka keranjang">
          <ShoppingCart :size="22" />
          <span v-if="cart.cartCount" class="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#166534] px-1 text-[10px] font-bold text-white">
            {{ cart.cartCount }}
          </span>
        </RouterLink>
        <button class="grid h-[42px] w-[42px] place-items-center rounded-full text-[#14532D]" aria-label="Buka menu" @click="drawerOpen = true">
          <Menu :size="26" />
        </button>
      </div>
    </div>

    <MobileNavigation :open="drawerOpen" :nav-items="navItems" @close="drawerOpen = false" />
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { Bell, Leaf, Menu, Search, ShoppingCart } from "lucide-vue-next";
import MobileNavigation from "./MobileNavigation.vue";
import { useCartStore } from "@/stores/cartStore";

const navItems = [
  { label: "Beranda", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Promo", to: "/promo" },
  { label: "Tentang Kami", to: "/#tentang" },
  { label: "Kontak", to: "/#kontak" },
];

const router = useRouter();
const cart = useCartStore();
const scrolled = ref(false);
const drawerOpen = ref(false);
const search = ref("");

const onScroll = () => {
  scrolled.value = window.scrollY > 8;
};

const goSearch = () => {
  router.push({ path: "/menu", query: search.value ? { search: search.value } : {} });
};

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>
