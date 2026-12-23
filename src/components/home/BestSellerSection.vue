<template>
  <section class="sg-container pb-10">
    <div class="rounded-3xl bg-white p-5 shadow-sm md:p-8">
      <SectionHeading title="BEST SELLER" subtitle="Minuman favorit pelanggan Segartji.">
        <BaseButton to="/menu" variant="outline" size="sm" class="min-w-max shrink-0 self-start px-5 sm:self-auto">
          Lihat Semua Menu
          <ArrowRight :size="17" />
        </BaseButton>
      </SectionHeading>

      <div v-if="loading" class="mt-7 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-5">
        <div v-for="item in 5" :key="item" class="h-85 animate-pulse rounded-2xl bg-slate-100" />
      </div>
      <div v-else-if="error" class="mt-7 rounded-2xl bg-red-50 p-5 text-sm font-semibold text-red-700">
        {{ error }}
      </div>
      <div v-else-if="products.length === 0" class="mt-7 rounded-2xl bg-[#F0FDF4] p-8 text-center text-[#14532D]">
        Belum ada produk best seller.
      </div>
      <div v-else class="mt-7 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 xl:grid-cols-5">
        <ProductCard v-for="product in products" :key="product.id" :product="product" @added="$emit('added', $event)" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowRight } from "lucide-vue-next";
import BaseButton from "@/components/common/BaseButton.vue";
import SectionHeading from "@/components/common/SectionHeading.vue";
import ProductCard from "./ProductCard.vue";

defineProps({
  products: { type: Array, required: true },
  loading: { type: Boolean, default: false },
  error: { type: String, default: "" },
});

defineEmits(["added"]);
</script>
