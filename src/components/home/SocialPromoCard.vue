<template>
  <article
    class="group relative flex min-h-73.75 overflow-hidden rounded-[14px] p-4 text-white transition duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-[0_18px_40px_rgba(0,0,0,0.15)]"
    :class="backgroundClass"
  >
    <div class="relative z-10 flex w-full flex-col">
      <div class="flex items-center gap-4">
        <img :src="icon" :alt="`${platform} logo`" class="h-12 w-12 object-contain" />
        <div class="leading-[1.05]">
          <p class="text-[18px] font-bold">{{ actionText }}</p>
          <h3 class="text-[22px] font-extrabold uppercase md:text-[24px]">{{ title }}</h3>
        </div>
      </div>

      <p class="mt-5 text-[13px] font-normal leading-[1.55] text-white/90">
        {{ description }}
      </p>

      <a
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="mx-auto mt-5 flex h-10 w-full items-center justify-center gap-2.5 rounded-full bg-white px-4 text-xs font-bold transition duration-300 hover:scale-[1.03] hover:bg-slate-50 hover:shadow-xl active:scale-[0.98] md:w-47.5"
        :style="{ color: buttonTextColor }"
      >
        <img
          :src="icon"
          :alt="`${platform} logo`"
          class="h-5 w-5 shrink-0 object-contain transition duration-300 group-hover:translate-x-0.5"
        />
        <span class="whitespace-nowrap">{{ buttonLabel }}</span>
      </a>

      <div class="voucher-ticket mt-auto flex w-full items-center gap-3 bg-white/95 px-4 py-3 text-[#111827]">
        <div class="grid h-10 w-10 place-items-center rounded-xl bg-[#FEF3C7] text-[#DC2626]">
          <Gift :size="22" />
        </div>
        <div>
          <p class="text-center text-[11px] font-semibold uppercase" :style="{ color: voucherTextColor }">Voucher</p>
          <p class="text-[26px] font-extrabold leading-none md:text-[28px]" :style="{ color: voucherTextColor }">
            Rp{{ formatPrice(voucher) }}
          </p>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from "vue";
import { Gift } from "lucide-vue-next";

const props = defineProps({
  platform: { type: String, required: true },
  actionText: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  voucher: { type: Number, required: true },
  icon: { type: String, required: true },
  url: { type: String, required: true },
  backgroundClass: { type: String, required: true },
  buttonTextColor: { type: String, required: true },
  voucherTextColor: { type: String, required: true },
});

const buttonLabel = computed(() =>
  props.platform.toLowerCase() === "youtube" ? "SUBSCRIBE YOUTUBE" : `FOLLOW ${props.title}`,
);

const formatPrice = (value) => Number(value || 0).toLocaleString("id-ID");
</script>

<style scoped>
.voucher-ticket {
  position: relative;
  overflow: hidden;
  border: 1px dashed rgba(17, 24, 39, 0.16);
  border-radius: 16px;
}

.voucher-ticket::before,
.voucher-ticket::after {
  position: absolute;
  top: 50%;
  width: 22px;
  height: 22px;
  content: "";
  background: currentColor;
  border-radius: 999px;
  opacity: 0.08;
  transform: translateY(-50%);
}

.voucher-ticket::before {
  left: -11px;
}

.voucher-ticket::after {
  right: -11px;
}
</style>
