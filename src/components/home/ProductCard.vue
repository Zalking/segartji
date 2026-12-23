<template>
  <article class="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white pb-4 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(0,0,0,0.08)]">
    <RouterLink :to="`/menu/${product.slug}`" class="relative block bg-[#F0FDF4]">
      <BaseBadge class="absolute left-3 top-3 z-10" tone="green">{{ product.badge }}</BaseBadge>
      <img
        :src="imageSrc"
        :alt="product.name"
        class="h-47.5 w-full object-cover p-3 transition duration-300 group-hover:scale-105"
        @error="useFallback"
      />
    </RouterLink>
    <div class="px-4">
      <h3 class="mt-3 min-h-10 text-[15px] font-semibold text-[#111827]">{{ product.name }}</h3>
      <div class="mt-1 flex items-center gap-1 text-xs text-[#111827]">
        <Star v-for="star in 5" :key="star" :size="14" class="fill-[#FACC15] text-[#FACC15]" />
        <span>({{ product.rating }})</span>
      </div>
      <div class="mt-2 text-lg font-bold text-[#111827]">Rp{{ formatPrice(product.price) }}</div>
      <button
        class="mt-4 flex h-10.5 w-full items-center justify-center gap-2 rounded-[10px] border border-[#166534] text-sm font-bold text-[#166534] transition hover:bg-[#166534] hover:text-white"
        @click="addProduct"
      >
        <ShoppingCart :size="17" />
        Tambah
      </button>
    </div>
  </article>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { ShoppingCart, Star } from "lucide-vue-next";
import BaseBadge from "@/components/common/BaseBadge.vue";
import { getProductImageUrl } from "@/data/homeData";
import { useCartStore } from "@/stores/cartStore";

const props = defineProps({
  product: { type: Object, required: true },
});

const emit = defineEmits(["added"]);
const cart = useCartStore();
const imageSrc = ref(getProductImageUrl(props.product));

const formatPrice = (value) => Number(value || 0).toLocaleString("id-ID");
const useFallback = () => {
  imageSrc.value = props.product.fallback;
};
const addProduct = () => {
  cart.addItem(props.product);
  emit("added", props.product);
};
</script>
