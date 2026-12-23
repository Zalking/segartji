<template>
  <span
    :class="[
      'inline-flex items-center justify-center rounded-full font-extrabold',
      tone === 'yellow'
        ? 'bg-[#FACC15] text-[#14532D]'
        : 'bg-[#DCFCE7] text-[#14532D]',
      size === 'lg' ? 'h-10.5 px-5 text-base' : 'h-6.5 px-3 text-[10px]',
    ]"
  >
    <slot />
  </span>
</template>

<script setup>
defineProps({
  tone: { type: String, default: "green" },
  size: { type: String, default: "sm" },
});
</script>
