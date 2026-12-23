<template>
  <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p v-if="eyebrow" class="text-xs font-extrabold uppercase tracking-[0.18em] text-[#166534]">
        {{ eyebrow }}
      </p>
      <h2 class="text-2xl font-extrabold text-[#14532D] sm:text-3xl">
        {{ title }}
      </h2>
      <p v-if="subtitle" class="mt-1 text-sm text-[#64748B] sm:text-base">
        {{ subtitle }}
      </p>
    </div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: "" },
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
});
</script>
