<template>
  <main class="sg-container py-8">
    <section class="rounded-[24px] bg-white p-6 shadow-sm md:p-8">
      <h1 class="text-3xl font-black text-[#14532D]">Keranjang</h1>
      <div v-if="cart.items.length === 0" class="mt-8 rounded-3xl bg-[#F0FDF4] p-8 text-center text-[#14532D]">
        Keranjang masih kosong.
      </div>
      <div v-else class="mt-8 grid gap-4">
        <article v-for="item in cart.items" :key="item.id" class="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4">
          <div>
            <h2 class="font-bold text-[#111827]">{{ item.name }}</h2>
            <p class="text-sm text-[#64748B]">Rp{{ formatPrice(item.price) }}</p>
          </div>
          <div class="flex items-center gap-3">
            <button class="grid h-9 w-9 place-items-center rounded-full border" @click="cart.decreaseQuantity(item.id)">-</button>
            <span class="font-bold">{{ item.quantity }}</span>
            <button class="grid h-9 w-9 place-items-center rounded-full border" @click="cart.increaseQuantity(item.id)">+</button>
          </div>
        </article>
        <div class="mt-4 flex items-center justify-between border-t border-slate-200 pt-5">
          <span class="font-bold">Subtotal</span>
          <strong class="text-2xl text-[#14532D]">Rp{{ formatPrice(cart.cartSubtotal) }}</strong>
        </div>
        <RouterLink to="/order" class="grid h-12 place-items-center rounded-full bg-[#14532D] font-bold text-white">
          Lanjut Checkout
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { RouterLink } from "vue-router";
import { useCartStore } from "@/stores/cartStore";

const cart = useCartStore();
const formatPrice = (value) => Number(value || 0).toLocaleString("id-ID");
</script>
