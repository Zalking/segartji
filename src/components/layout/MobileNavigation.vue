<template>
  <Transition name="drawer">
    <div v-if="open" class="fixed inset-0 z-[70] lg:hidden">
      <button
        class="absolute inset-0 bg-slate-950/35"
        aria-label="Tutup menu"
        @click="$emit('close')"
      />
      <aside class="absolute right-0 top-0 h-full w-[min(86vw,360px)] bg-white p-6 shadow-2xl">
        <div class="mb-8 flex items-center justify-between">
          <div class="font-extrabold text-[#14532D]">SEGARTJI</div>
          <button class="rounded-full p-2 text-[#14532D]" aria-label="Tutup menu" @click="$emit('close')">
            <X :size="24" />
          </button>
        </div>
        <nav class="grid gap-3">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="rounded-2xl px-4 py-3 font-semibold text-slate-700 transition hover:bg-[#DCFCE7] hover:text-[#14532D]"
            active-class="bg-[#DCFCE7] text-[#14532D]"
            @click="$emit('close')"
          >
            {{ item.label }}
          </RouterLink>
        </nav>
        <div class="mt-8 grid grid-cols-2 gap-3">
          <RouterLink class="rounded-full border border-[#166534] px-4 py-3 text-center font-bold text-[#14532D]" to="/login" @click="$emit('close')">
            Masuk
          </RouterLink>
          <RouterLink class="rounded-full bg-[#14532D] px-4 py-3 text-center font-bold text-white" to="/register" @click="$emit('close')">
            Daftar
          </RouterLink>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { X } from "lucide-vue-next";

defineProps({
  open: { type: Boolean, default: false },
  navItems: { type: Array, required: true },
});

defineEmits(["close"]);
</script>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
</style>
