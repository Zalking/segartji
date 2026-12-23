<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-80 grid place-items-center bg-slate-950/45 px-4"
      role="dialog"
      aria-modal="true"
      @click.self="$emit('update:modelValue', false)"
    >
      <div
        class="w-full max-w-lg rounded-3xl bg-white p-6 shadow-[0_12px_35px_rgba(0,0,0,0.12)]"
      >
        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
});

defineEmits(["update:modelValue"]);
</script>
