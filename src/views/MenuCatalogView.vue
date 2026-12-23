<template>
  <main class="bg-[#F8FAFC] py-6">
    <section class="menu-shell">
      <aside class="menu-sidebar">
        <div>
          <h2 class="text-sm font-extrabold text-[#111827]">Kategori</h2>
          <div class="mt-4 grid gap-2">
            <button
              v-for="category in primaryCategories"
              :key="category.id"
              class="flex h-11 items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold transition"
              :class="activeCategory === category.id ? 'bg-[#DCFCE7] text-[#166534]' : 'text-[#111827] hover:bg-[#F8FAFC]'"
              @click="activeCategory = category.id"
            >
              <component :is="category.icon" :size="19" />
              {{ category.label }}
            </button>
          </div>
        </div>

        <div class="mt-7 border-t border-[#E5E7EB] pt-7">
          <h2 class="text-sm font-extrabold text-[#111827]">Filter</h2>
          <div class="mt-5">
            <p class="text-xs font-bold text-[#111827]">Harga</p>
            <div class="mt-3 text-xs text-[#64748B]">Rp5.000 - Rp80.000</div>
            <div class="mt-4 flex items-center gap-2">
              <span class="h-3 w-3 rounded-full bg-[#166534]" />
              <div class="h-1.5 flex-1 rounded-full bg-[#166534]" />
              <span class="h-3 w-3 rounded-full bg-[#166534]" />
            </div>
          </div>

          <div class="mt-6">
            <p class="text-xs font-bold text-[#111827]">{{ activeCategory === "makanan" ? "Tipe Makanan" : "Jenis Menu" }}</p>
            <label v-for="type in activeTypes" :key="type" class="mt-3 flex items-center gap-2 text-xs text-[#4B5563]">
              <input type="checkbox" class="h-4 w-4 rounded border-slate-300 accent-[#166534]" :checked="type === 'Semua'" />
              {{ type }}
            </label>
          </div>

          <div class="mt-6">
            <p class="text-xs font-bold text-[#111827]">Rating</p>
            <label v-for="rating in ratings" :key="rating" class="mt-3 flex items-center gap-2 text-xs text-[#4B5563]">
              <input type="checkbox" class="h-4 w-4 rounded border-slate-300 accent-[#166534]" :checked="rating === 'Semua'" />
              <span class="flex items-center gap-1">
                <Star v-for="star in ratingStars(rating)" :key="star" :size="14" class="fill-[#FACC15] text-[#FACC15]" />
                {{ rating }}
              </span>
            </label>
          </div>

          <button class="mt-7 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#166534] text-xs font-bold text-[#166534] transition hover:bg-[#166534] hover:text-white">
            <RotateCcw :size="15" />
            Reset Filter
          </button>
        </div>
      </aside>

      <div class="menu-content">
        <section v-for="section in visibleSections" :key="section.id" class="border-[#E5E7EB] pb-8 last:pb-0 [&:not(:last-child)]:mb-8 [&:not(:last-child)]:border-b">
          <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div class="flex items-start gap-4">
              <div class="grid h-14 w-14 shrink-0 place-items-center rounded-xl" :class="section.iconBg">
                <component :is="section.icon" :size="28" :class="section.iconColor" />
              </div>
              <div>
                <h2 class="text-3xl font-extrabold text-[#14532D]">{{ section.title }}</h2>
                <p class="mt-1 text-sm leading-6 text-[#4B5563]">{{ section.description }}</p>
              </div>
            </div>
            <select class="h-10 rounded-xl border border-[#E5E7EB] bg-white px-4 text-sm text-[#111827]">
              <option>Urutkan: Terpopuler</option>
              <option>Harga Terendah</option>
              <option>Harga Tertinggi</option>
            </select>
          </div>

          <div class="menu-product-grid mt-7">
            <article
              v-for="product in section.products"
              :key="product.id"
              class="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
            >
              <RouterLink :to="`/menu/${product.slug}`" class="relative block bg-[#F8FAFC]">
                <span
                  v-if="product.badge"
                  class="absolute left-3 top-3 z-10 rounded-full bg-[#166534] px-3 py-1 text-[10px] font-extrabold uppercase text-white"
                >
                  {{ product.badge }}
                </span>
                <img
                  :src="getProductImageUrl(product)"
                  :alt="product.name"
                  class="h-[150px] w-full object-cover object-center transition duration-300 group-hover:scale-105"
                />
              </RouterLink>
              <div class="p-4">
                <h3 class="min-h-9 text-[15px] font-extrabold leading-snug text-[#111827]">{{ product.name }}</h3>
                <div class="mt-2 flex items-center gap-1 text-xs text-[#111827]">
                  <Star v-for="star in 5" :key="star" :size="14" class="fill-[#FACC15] text-[#FACC15]" />
                  <span>({{ product.rating }})</span>
                </div>
                <p class="mt-2 text-lg font-extrabold text-[#111827]">Rp{{ formatPrice(product.price) }}</p>
                <button
                  class="mt-4 flex h-9 w-full items-center justify-center gap-2 rounded-md border border-[#166534] text-xs font-bold text-[#166534] transition hover:bg-[#166534] hover:text-white"
                  @click="addToCart(product)"
                >
                  <ShoppingCart :size="15" />
                  Tambah
                </button>
              </div>
            </article>
          </div>
        </section>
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
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import {
  CakeSlice,
  Coffee,
  Grid3X3,
  PackageCheck,
  RotateCcw,
  ShoppingCart,
  Star,
  Tags,
  Utensils,
} from "lucide-vue-next";
import { bestSellerProducts, getProductImageUrl } from "@/data/homeData";
import bobaMilkTeaImage from "@/assets/images/products/boba-milk-tea.webp";
import cheeseTeaImage from "@/assets/images/products/cheese-tea.webp";
import mangoTeaImage from "@/assets/images/products/mango-tea.webp";
import matchaLatteImage from "@/assets/images/products/matcha-latte.webp";
import nasiAyamImage from "@/assets/images/menu/nasi-ayam-crispy.webp";
import mieGorengImage from "@/assets/images/menu/mie-goreng-segartji.webp";
import spaghettiImage from "@/assets/images/menu/spaghetti-bolognese.png";
import sandwichImage from "@/assets/images/menu/chicken-sandwich.png";
import friesImage from "@/assets/images/menu/french-fries.png";
import pisangImage from "@/assets/images/menu/pisang-goreng-keju.png";
import tiramisuImage from "@/assets/images/menu/tiramisu-cake.webp";
import cheesecakeImage from "@/assets/images/menu/cheesecake-blueberry.webp";
import lavaCakeImage from "@/assets/images/menu/choco-lava-cake.png";
import pannaCottaImage from "@/assets/images/menu/panna-cotta.png";
import mangoPuddingImage from "@/assets/images/menu/mango-pudding.png";
import iceCreamImage from "@/assets/images/menu/ice-cream-cup.png";
import { useCartStore } from "@/stores/cartStore";

const activeCategory = ref("makanan");
const toast = ref("");
let toastTimer;
const cart = useCartStore();

const primaryCategories = [
  { id: "all", label: "Semua Menu", icon: Grid3X3 },
  { id: "minuman", label: "Minuman", icon: Coffee },
  { id: "makanan", label: "Makanan", icon: Utensils },
  { id: "dessert", label: "Dessert", icon: CakeSlice },
  { id: "paket", label: "Paket Hemat", icon: Tags },
];

const typeFilters = {
  all: ["Semua", "Minuman", "Makanan", "Dessert", "Paket Hemat"],
  minuman: ["Semua", "Signature Tea", "Fresh Tea", "Milk Tea", "Fruit Tea", "Cheese Tea", "Boba Series"],
  makanan: ["Semua", "Makanan Ringan", "Makanan Berat"],
  dessert: ["Semua", "Cake", "Pudding", "Ice Cream"],
  paket: ["Semua", "Paket Berdua", "Paket Keluarga", "Paket Hemat"],
};

const ratings = ["Semua", "4.5 ke atas", "4.0 ke atas", "3.5 ke atas"];

const drinks = [
  ...bestSellerProducts.map((product, index) => ({
    ...product,
    category: "minuman",
    badge: index === 0 ? "BEST SELLER" : product.badge,
  })),
  {
    id: 6,
    slug: "cheese-tea",
    name: "Cheese Tea",
    price: 21900,
    rating: 4.8,
    reviews: 68,
    badge: "NEW",
    image: cheeseTeaImage,
    category: "minuman",
  },
  {
    id: 7,
    slug: "boba-milk-tea",
    name: "Boba Milk Tea",
    price: 22900,
    rating: 4.8,
    reviews: 91,
    badge: "BEST SELLER",
    image: bobaMilkTeaImage,
    category: "minuman",
  },
  {
    id: 8,
    slug: "mango-tea",
    name: "Mango Tea",
    price: 20900,
    rating: 4.8,
    reviews: 73,
    badge: "PROMO",
    image: mangoTeaImage,
    category: "minuman",
  },
  {
    id: 9,
    slug: "matcha-latte",
    name: "Matcha Latte",
    price: 23900,
    rating: 4.7,
    reviews: 64,
    badge: "NEW",
    image: matchaLatteImage,
    category: "minuman",
  },
];

const foods = [
  { id: 101, slug: "nasi-ayam-crispy", name: "Nasi Ayam Crispy", price: 25900, rating: 4.8, badge: "BEST SELLER", image: nasiAyamImage },
  { id: 102, slug: "mie-goreng-segartji", name: "Mie Goreng Segartji", price: 22900, rating: 4.7, badge: "NEW", image: mieGorengImage },
  { id: 103, slug: "spaghetti-bolognese", name: "Spaghetti Bolognese", price: 28900, rating: 4.6, image: spaghettiImage },
  { id: 104, slug: "chicken-sandwich", name: "Chicken Sandwich", price: 24900, rating: 4.8, image: sandwichImage },
  { id: 105, slug: "french-fries", name: "French Fries", price: 16900, rating: 4.5, image: friesImage },
  { id: 106, slug: "pisang-goreng-keju", name: "Pisang Goreng Keju", price: 18900, rating: 4.6, image: pisangImage },
];

const desserts = [
  { id: 201, slug: "tiramisu-cake", name: "Tiramisu Cake", price: 25900, rating: 4.8, badge: "BEST SELLER", image: tiramisuImage },
  { id: 202, slug: "cheesecake-blueberry", name: "Cheesecake Blueberry", price: 26900, rating: 4.7, badge: "NEW", image: cheesecakeImage },
  { id: 203, slug: "choco-lava-cake", name: "Choco Lava Cake", price: 24900, rating: 4.8, image: lavaCakeImage },
  { id: 204, slug: "panna-cotta", name: "Panna Cotta", price: 22900, rating: 4.6, image: pannaCottaImage },
  { id: 205, slug: "mango-pudding", name: "Mango Pudding", price: 19900, rating: 4.7, image: mangoPuddingImage },
  { id: 206, slug: "ice-cream-cup", name: "Ice Cream Cup", price: 17900, rating: 4.5, image: iceCreamImage },
];

const packages = [
  { id: 301, slug: "paket-tea-time", name: "Paket Tea Time", price: 39900, rating: 4.9, badge: "PROMO", image: drinks[0].image },
  { id: 302, slug: "paket-berdua", name: "Paket Berdua", price: 45900, rating: 4.8, badge: "BEST SELLER", image: foods[1].image },
  { id: 303, slug: "paket-dessert-tea", name: "Paket Dessert Tea", price: 42900, rating: 4.7, badge: "NEW", image: desserts[1].image },
];

const sections = [
  {
    id: "minuman",
    title: "Minuman",
    description: "Berbagai pilihan teh Segartji yang segar dan premium.",
    icon: Coffee,
    iconBg: "bg-[#DCFCE7]",
    iconColor: "text-[#166534]",
    products: drinks,
  },
  {
    id: "makanan",
    title: "Makanan",
    description: "Pilihan makanan lezat yang cocok dinikmati bersama teh favoritmu.",
    icon: Utensils,
    iconBg: "bg-[#DCFCE7]",
    iconColor: "text-[#166534]",
    products: foods,
  },
  {
    id: "dessert",
    title: "Dessert",
    description: "Dessert manis yang pas untuk pelengkap waktu santaimu.",
    icon: CakeSlice,
    iconBg: "bg-[#FCE7F3]",
    iconColor: "text-[#BE123C]",
    products: desserts,
  },
  {
    id: "paket",
    title: "Paket Hemat",
    description: "Kombinasi menu favorit dengan harga yang lebih ringan.",
    icon: PackageCheck,
    iconBg: "bg-[#FEF3C7]",
    iconColor: "text-[#A16207]",
    products: packages,
  },
];

const activeTypes = computed(() => typeFilters[activeCategory.value] || typeFilters.all);

const visibleSections = computed(() => {
  if (activeCategory.value === "all") return sections;
  return sections.filter((section) => section.id === activeCategory.value);
});

const ratingStars = (rating) => (rating === "Semua" ? 1 : 4);
const formatPrice = (value) => Number(value || 0).toLocaleString("id-ID");

const addToCart = (product) => {
  cart.addItem(product);
  toast.value = `${product.name} ditambahkan ke keranjang`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.value = "";
  }, 2000);
};
</script>

<style scoped>
.menu-shell {
  display: grid;
  width: min(100% - 32px, 1536px);
  margin: 0 auto;
  gap: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  background: #ffffff;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.menu-sidebar {
  align-self: start;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: #ffffff;
  padding: 20px;
}

.menu-content {
  min-width: 0;
}

.menu-product-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

@media (min-width: 768px) {
  .menu-product-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .menu-shell {
    grid-template-columns: 255px minmax(0, 1fr);
  }

  .menu-sidebar {
    position: sticky;
    top: 96px;
  }

  .menu-product-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 1400px) {
  .menu-product-grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .menu-shell {
    width: min(100% - 24px, 1536px);
    padding: 16px;
    border-radius: 18px;
  }

  .menu-product-grid {
    gap: 14px;
  }
}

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
