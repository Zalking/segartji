<template>
  <main>
    <HeroPromoSlider :slides="promoSlides" />
    <SocialPromoSection :promos="socialPromos" />
    <VoucherSteps :steps="voucherSteps" />
    <BestSellerSection
      :products="products.bestSellers"
      :loading="products.loading"
      :error="products.error"
      @added="showToast"
    />

    <section id="tentang" class="sg-container pb-10">
      <div class="rounded-[24px] bg-[#DCFCE7] p-8 text-center">
        <h2 class="text-2xl font-black text-[#14532D]">Fresh & Natural Tea</h2>
        <p class="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#166534]">
          SEGARTJI menghadirkan minuman teh segar dengan karakter buah asli, aroma ringan, dan rasa yang mudah dinikmati setiap hari.
        </p>
      </div>
    </section>

    <Transition name="toast">
      <div v-if="toast" class="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-[#14532D] px-5 py-3 text-sm font-bold text-white shadow-xl">
        {{ toast }}
      </div>
    </Transition>
  </main>
</template>

<script setup>
import { onMounted, ref } from "vue";
import BestSellerSection from "@/components/home/BestSellerSection.vue";
import HeroPromoSlider from "@/components/home/HeroPromoSlider.vue";
import SocialPromoSection from "@/components/home/SocialPromoSection.vue";
import VoucherSteps from "@/components/home/VoucherSteps.vue";
import { promoSlides, socialPromos, voucherSteps } from "@/data/homeData";
import { useProductStore } from "@/stores/productStore";

const products = useProductStore();
const toast = ref("");
let toastTimer;

const showToast = (product) => {
  toast.value = `${product.name} ditambahkan ke keranjang`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.value = "";
  }, 2200);
};

onMounted(() => {
  products.fetchBestSellers();
});
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 12px);
}
</style>
