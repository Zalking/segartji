<template>
  <div class="text-white">
    <p class="mb-3 text-center text-sm font-bold md:text-left">Promo Berakhir Dalam</p>
    <div v-if="!expired" class="grid grid-cols-4 gap-2">
      <div
        v-for="unit in units"
        :key="unit.label"
        class="grid h-16 place-items-center rounded-xl border border-white/20 bg-white/10 px-2 backdrop-blur-md sm:h-19 sm:w-15.5"
      >
        <div class="text-center">
          <div class="text-xl font-bold leading-none sm:text-[28px]">{{ unit.value }}</div>
          <div class="mt-2 text-[11px] sm:text-[13px]">{{ unit.label }}</div>
        </div>
      </div>
    </div>
    <p v-else class="rounded-2xl bg-white/10 px-4 py-3 text-sm font-bold backdrop-blur-md">
      Promo telah berakhir
    </p>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";

const props = defineProps({
  endDate: { type: String, required: true },
});

const emit = defineEmits(["expired"]);
const now = ref(Date.now());
let timer;

const remaining = computed(() => Math.max(new Date(props.endDate).getTime() - now.value, 0));
const expired = computed(() => remaining.value <= 0);

const pad = (value) => String(value).padStart(2, "0");

const units = computed(() => {
  const totalSeconds = Math.floor(remaining.value / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { label: "Hari", value: pad(days) },
    { label: "Jam", value: pad(hours) },
    { label: "Menit", value: pad(minutes) },
    { label: "Detik", value: pad(seconds) },
  ];
});

onMounted(() => {
  timer = window.setInterval(() => {
    now.value = Date.now();
    if (expired.value) emit("expired");
  }, 1000);
});

onUnmounted(() => {
  window.clearInterval(timer);
});
</script>
