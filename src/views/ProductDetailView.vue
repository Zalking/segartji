<template>
  <main class="sg-container py-8">
    <div class="grid gap-8 rounded-[24px] bg-white p-6 shadow-sm md:grid-cols-[420px_1fr] md:p-8">
      <div class="rounded-[24px] bg-[#F0FDF4] p-6">
        <img :src="imageSrc" :alt="product.name" class="h-[360px] w-full object-contain" @error="imageSrc = product.fallback" />
      </div>
      <div class="flex flex-col justify-center">
        <p class="text-sm font-extrabold uppercase tracking-[0.18em] text-[#166534]">SEGARTJI MENU</p>
        <h1 class="mt-3 text-4xl font-black text-[#111827]">{{ product.name }}</h1>
        <p class="mt-4 max-w-xl text-[#64748B]">
          Minuman teh segar pilihan Segartji. Detail produk ini siap dihubungkan ke endpoint Laravel `GET /products/:slug`.
        </p>
        <div class="mt-6 text-3xl font-black text-[#14532D]">Rp{{ formatPrice(product.price) }}</div>
        <button
          class="mt-8 h-14 w-full max-w-xs rounded-full bg-[#FACC15] font-extrabold text-[#14532D] transition hover:scale-[1.03] hover:bg-[#EAB308]"
          @click="cart.addItem(product)"
        >
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed, ref, watchEffect } from "vue";
import { useRoute } from "vue-router";
import { bestSellerProducts, getProductImageUrl } from "@/data/homeData";
import { useCartStore } from "@/stores/cartStore";

const route = useRoute();
const cart = useCartStore();

const product = computed(
  () => bestSellerProducts.find((item) => item.slug === route.params.slug) || bestSellerProducts[0],
);
const imageSrc = ref("");

watchEffect(() => {
  imageSrc.value = getProductImageUrl(product.value);
});

const formatPrice = (value) => Number(value || 0).toLocaleString("id-ID");
</script>
