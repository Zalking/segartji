<template>
  <section class="sg-container pt-5">
    <div class="relative">
      <Swiper
        :modules="modules"
        :slides-per-view="1"
        :loop="true"
        :speed="700"
        :autoplay="{ delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: false }"
        :pagination="{ clickable: true, el: '.segartji-pagination' }"
        :navigation="{ prevEl: '.segartji-prev', nextEl: '.segartji-next' }"
        :a11y="{ enabled: true }"
        class="aspect-1792/891 min-h-105 overflow-hidden rounded-3xl sm:min-h-0"
      >
        <SwiperSlide v-for="slide in slides" :key="slide.id">
          <HeroPromoSlide :slide="slide" />
        </SwiperSlide>
      </Swiper>

      <button class="segartji-prev absolute -left-2.5 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#166534] shadow-lg transition hover:scale-105 hover:bg-[#DCFCE7] md:-left-5.5 md:h-14 md:w-14" aria-label="Slide sebelumnya">
        <ChevronLeft :size="26" />
      </button>
      <button class="segartji-next absolute -right-2.5 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-[#166534] shadow-lg transition hover:scale-105 hover:bg-[#DCFCE7] md:-right-5.5 md:h-14 md:w-14" aria-label="Slide berikutnya">
        <ChevronRight :size="26" />
      </button>
      <div class="segartji-pagination absolute bottom-[7%] left-[5%] z-20 flex items-center gap-3" />
    </div>
  </section>
</template>

<script setup>
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/vue";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
import HeroPromoSlide from "./HeroPromoSlide.vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

defineProps({
  slides: { type: Array, required: true },
});

const modules = [Navigation, Pagination, Autoplay, A11y];
</script>

<style>
.segartji-pagination .swiper-pagination-bullet {
  width: 10px;
  height: 10px;
  margin: 0 !important;
  border-radius: 999px;
  background: #ffffff;
  opacity: 0.65;
  transition: all 0.3s ease;
}

.segartji-pagination .swiper-pagination-bullet-active {
  width: 28px;
  background: #22c55e;
  opacity: 1;
}
</style>
