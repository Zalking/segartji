<template>
  <component
    :is="to ? RouterLink : href ? 'a' : 'button'"
    :to="to"
    :href="href"
    :target="href ? '_blank' : undefined"
    :rel="href ? 'noopener noreferrer' : undefined"
    :type="!to && !href ? type : undefined"
    :disabled="disabled"
    :class="[
      'inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-bold transition duration-300 active:scale-[0.98]',
      'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300',
      variantClass,
      sizeClass,
      disabled ? 'cursor-not-allowed bg-slate-300 text-slate-500 shadow-none hover:scale-100' : '',
    ]"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";

const props = defineProps({
  to: { type: [String, Object], default: "" },
  href: { type: String, default: "" },
  type: { type: String, default: "button" },
  variant: { type: String, default: "primary" },
  size: { type: String, default: "md" },
  disabled: { type: Boolean, default: false },
});

const variantClass = computed(() => {
  if (props.variant === "outline") {
    return "border border-[#166534] bg-white text-[#14532D] hover:bg-[#166534] hover:text-white";
  }
  if (props.variant === "yellow") {
    return "bg-[#FACC15] text-[#14532D] shadow-[0_10px_25px_rgba(250,204,21,0.22)] hover:scale-[1.03] hover:bg-[#EAB308] hover:shadow-[0_10px_25px_rgba(250,204,21,0.35)]";
  }
  return "bg-[#14532D] text-white hover:scale-[1.02] hover:bg-[#166534]";
});

const sizeClass = computed(() => {
  if (props.size === "sm") return "h-10.5 px-5 text-sm";
  if (props.size === "lg") return "h-14 px-7 text-base";
  return "h-12 px-6 text-sm";
});
</script>
