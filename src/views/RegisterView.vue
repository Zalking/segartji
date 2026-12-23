<template>
  <main class="sg-container py-8">
    <section class="mx-auto max-w-md rounded-[24px] bg-white p-8 shadow-sm">
      <h1 class="text-2xl font-black text-[#14532D]">Daftar</h1>
      <p class="mt-2 text-sm text-[#64748B]">Form daftar siap dihubungkan ke endpoint register Laravel.</p>
      <div class="mt-6 grid gap-4">
        <input class="h-12 rounded-2xl border border-slate-200 px-4" placeholder="Nama lengkap" />
        <input class="h-12 rounded-2xl border border-slate-200 px-4" placeholder="Email" />
        <input class="h-12 rounded-2xl border border-slate-200 px-4" placeholder="Password" type="password" />
        <button class="h-12 rounded-full bg-[#14532D] font-bold text-white">Daftar</button>
      </div>
    </section>
  </main>
</template>

<script setup>
</script>
