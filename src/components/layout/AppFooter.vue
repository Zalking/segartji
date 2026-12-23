<template>
  <footer id="kontak" class="mt-12 border-t border-slate-200 bg-white">
    <div class="sg-container grid gap-8 py-10 md:grid-cols-[1.2fr_1fr_1fr]">
      <div>
        <div class="text-2xl font-black text-[#14532D]">SEGARTJI</div>
        <p class="mt-2 max-w-sm text-sm leading-6 text-[#64748B]">
          Fresh & Natural Tea untuk pecinta teh lemon, lychee tea, peach tea, jasmine green tea, dan varian teh segar lainnya.
        </p>
      </div>
      <div>
        <h3 class="font-bold text-[#111827]">Navigasi</h3>
        <div class="mt-3 grid gap-2 text-sm text-[#64748B]">
          <RouterLink to="/">Beranda</RouterLink>
          <RouterLink to="/menu">Menu</RouterLink>
          <RouterLink to="/promo">Promo</RouterLink>
        </div>
      </div>
      <div>
        <h3 class="font-bold text-[#111827]">Kontak</h3>
        <p class="mt-3 text-sm text-[#64748B]">Instagram, TikTok, dan YouTube: @segartji</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
