<template>
  <div
    class="relative min-h-27 w-full max-w-[320px] overflow-hidden rounded-[18px] border border-dashed border-[#22C55E] bg-[linear-gradient(135deg,#F0FDF4,#DCFCE7)] px-5 py-4 text-center shadow-[0_10px_25px_rgba(21,128,61,0.10)] md:w-60"
  >
    <Sparkles class="absolute right-4 top-4 text-[#FACC15]" :size="18" />
    <Leaf class="absolute bottom-4 left-4 rotate-[-18deg] text-[#22C55E]" :size="22" />
    <Gift class="absolute left-5 top-5 text-[#15803D]" :size="20" />
    <div class="relative">
      <p class="text-[12px] font-semibold text-[#166534]">TOTAL VOUCHER HINGGA</p>
      <p class="mt-1.5 text-[38px] font-extrabold leading-none text-[#15803D] md:text-[40px]">
        Rp40.000
      </p>
      <p class="mt-1.5 text-[11px] font-medium text-[#166534]">UNTUK PEMBELIAN PERTAMA</p>
    </div>
  </div>
</template>

<script setup>
import { Gift, Leaf, Sparkles } from "lucide-vue-next";
</script>
