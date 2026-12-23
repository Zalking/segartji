<template>
  <section class="sg-container py-10">
    <h2 class="mb-7 mt-0 text-center text-2xl font-bold leading-tight text-[#166534] md:mb-8 md:mt-0 md:text-[30px]">
      CARA MENDAPATKAN <span class="block md:inline">VOUCHER</span>
    </h2>

    <div class="hidden grid-cols-3 gap-x-6 gap-y-10 md:grid xl:grid-cols-6">
      <div v-for="(step, index) in steps" :key="step.id" class="relative text-center">
        <div
          v-if="index < steps.length - 1"
          class="absolute left-[64%] top-9 hidden h-0.5 w-[72%] border-t-2 border-dashed border-[#166534] xl:block"
        />
        <div class="relative mx-auto grid h-[72px] w-[72px] place-items-center rounded-full border border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]">
          <component :is="iconMap[step.icon]" :size="32" />
          <span class="absolute -bottom-3 grid h-[22px] w-[22px] place-items-center rounded-full bg-[#15803D] text-xs font-bold text-white">
            {{ step.id }}
          </span>
        </div>
        <p class="mx-auto mt-7 max-w-[150px] text-center text-base font-semibold leading-[1.4] text-[#111827]">
          {{ step.title }}
        </p>
      </div>
    </div>

    <div class="grid gap-6 md:hidden">
      <div v-for="(step, index) in steps" :key="step.id" class="relative grid grid-cols-[72px_1fr] gap-4">
        <div
          v-if="index < steps.length - 1"
          class="absolute left-9 top-[72px] h-6 border-l-2 border-dashed border-[#166534]"
        />
        <div class="relative grid h-[72px] w-[72px] place-items-center rounded-full border border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]">
          <component :is="iconMap[step.icon]" :size="32" />
          <span class="absolute -right-1 -top-1 grid h-[22px] w-[22px] place-items-center rounded-full bg-[#15803D] text-xs font-bold text-white">
            {{ step.id }}
          </span>
        </div>
        <div class="flex items-center text-left text-sm font-semibold leading-[1.4] text-[#111827]">
          {{ step.title }}
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { BadgePercent, Instagram, Music2, ShoppingBag, Smartphone, Youtube } from "lucide-vue-next";

defineProps({
  steps: { type: Array, required: true },
});

const iconMap = {
  Instagram,
  Music2,
  Youtube,
  Smartphone,
  BadgePercent,
  ShoppingBag,
};
</script>
