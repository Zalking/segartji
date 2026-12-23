<template>
  <section class="sg-container mt-6">
    <div class="rounded-[24px] border border-[#E5E7EB] bg-white p-4 shadow-[0_12px_35px_rgba(0,0,0,0.06)] md:p-5">
      <div class="grid gap-5 xl:grid-cols-[280px_1fr] xl:gap-6">
        <div class="fade-up">
          <h2 class="max-w-[280px] text-[32px] font-extrabold leading-[1.1] tracking-[-1px] text-[#111827] md:text-[36px] xl:text-[34px]">
            FOLLOW SEGARTJI
            <span class="block text-[#166534]">DAN DAPATKAN</span>
            <span class="block bg-[linear-gradient(90deg,#22C55E,#15803D)] bg-clip-text text-transparent">
              VOUCHER DISKON!
            </span>
          </h2>
          <p class="mt-4 max-w-[270px] text-sm leading-[1.55] text-[#4B5563] md:text-[15px] xl:text-sm">
            Ikuti seluruh akun media sosial resmi Segartji dan dapatkan voucher hingga
            <strong class="font-bold text-[#15803D]">Rp40.000</strong>
            untuk pembelian pertamamu.
          </p>
          <div class="mt-5">
            <VoucherTotalCard />
          </div>
        </div>

        <div class="grid gap-5 self-center md:grid-cols-2 xl:grid-cols-3">
          <SocialPromoCard
            v-for="promo in promos"
            :key="promo.id"
            :platform="promo.platform"
            :action-text="promo.actionText"
            :title="promo.title"
            :description="promo.description"
            :voucher="promo.voucher"
            :icon="promo.icon"
            :url="promo.url"
            :background-class="promo.backgroundClass"
            :button-text-color="promo.buttonTextColor"
            :voucher-text-color="promo.voucherTextColor"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SocialPromoCard from "./SocialPromoCard.vue";
import VoucherTotalCard from "./VoucherTotalCard.vue";

defineProps({
  promos: { type: Array, required: true },
});
</script>
