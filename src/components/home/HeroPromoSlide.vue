<template>
  <article
    class="relative h-full cursor-pointer overflow-hidden rounded-3xl bg-[#14532D] shadow-[0_12px_35px_rgba(0,0,0,0.08)]"
    role="button"
    tabindex="0"
    :aria-label="`Lihat promo ${slide.title}`"
    @click="goToPromo"
    @keydown.enter="goToPromo"
  >
    <img
      :src="slide.image"
      :alt="`${slide.title} promo banner`"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <div class="absolute inset-0 bg-linear-to-b from-black/5 via-transparent to-black/5" />

    <div class="absolute bottom-[5%] left-[12%] z-10 flex w-[80%] flex-col gap-3 sm:bottom-[6%] sm:left-[14%] md:w-auto md:flex-row md:items-end md:gap-6 xl:bottom-[7%] xl:left-[14.5%]">
      <div class="slide-left">
        <BaseButton
          to="/menu/teh-lemon"
          variant="yellow"
          size="lg"
          :disabled="promoExpired"
          class="w-full max-w-[320px] md:w-59"
          @click.stop
        >
          PESAN SEKARANG
          <ArrowRight class="transition duration-300 group-hover:translate-x-1" :size="20" />
        </BaseButton>
      </div>
      <CountdownTimer
        class="md:translate-x-4 xl:translate-x-6"
        :end-date="slide.endDate"
        @expired="promoExpired = true"
      />
    </div>
  </article>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { ArrowRight } from "lucide-vue-next";
import BaseButton from "@/components/common/BaseButton.vue";
import CountdownTimer from "./CountdownTimer.vue";

const props = defineProps({
  slide: { type: Object, required: true },
});

const router = useRouter();
const promoExpired = ref(false);

const goToPromo = () => router.push(props.slide.route || "/promo");
</script>
