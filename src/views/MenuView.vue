<template>
  <v-app style="background: #FAFAF7; font-family: 'DM Sans', sans-serif;">

    <component :is="'style'">
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=DM+Sans:wght@300;400;500&display=swap');
    </component>

    <!-- App Bar -->
    <v-app-bar app flat style="background: #085041;">
      <v-app-bar-title>
        <span style="font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #9FE1CB;">
          🍵 Segar<em style="color: #E1F5EE; font-style:italic;">tji</em>
        </span>
      </v-app-bar-title>
      <v-spacer />
      <v-btn icon class="mr-2" to="/order" style="background: rgba(255,255,255,0.1); border-radius: 50%;">
        <v-badge :content="totalItems" :model-value="totalItems > 0" color="orange-darken-2">
          <v-icon color="#E1F5EE">mdi-cart-outline</v-icon>
        </v-badge>
      </v-btn>
    </v-app-bar>

    <v-main>

      <!-- Hero Section -->
      <div class="sg-hero">
        <div class="sg-hero-orb sg-hero-orb--1" />
        <div class="sg-hero-orb sg-hero-orb--2" />
        <div class="sg-hero-inner">
          <div class="sg-hero-tag">✦ Menu Hari Ini</div>
          <h1 class="sg-hero-title">Rasa <em>Autentik</em>,<br>Suasana Hangat</h1>
          <p class="sg-hero-sub">Minuman segar, camilan lezat — semua hadir untuk hari-harimu.</p>
          <div class="sg-pills">
            <button
              v-for="f in tagFilters"
              :key="f.value"
              class="sg-pill"
              :class="{ active: activeTag === f.value }"
              @click="activeTag = f.value"
            >{{ f.label }}</button>
          </div>
        </div>
      </div>

      <div class="sg-content-wrap">

        <!-- Search -->
        <div class="sg-search-wrap">
          <v-icon class="sg-search-icon" size="18">mdi-magnify</v-icon>
          <input
            v-model="searchQuery"
            class="sg-search"
            type="text"
            placeholder="Cari menu favorit kamu..."
          />
        </div>

        <!-- Category Tabs -->
        <div class="sg-tabs">
          <button
            v-for="cat in categories"
            :key="cat"
            class="sg-tab"
            :class="{ active: activeCategory === cat }"
            @click="activeCategory = cat"
          >{{ catLabel[cat] }}</button>
        </div>

        <!-- Error Alert -->
        <v-alert v-if="errorMessage" type="error" variant="tonal" class="mb-4 mt-2">
          {{ errorMessage }}
        </v-alert>

        <!-- Loading Skeleton -->
        <div v-if="loading" class="sg-grid">
          <div v-for="n in 6" :key="n" class="sg-skeleton" />
        </div>

        <template v-else>
          <div class="sg-section-header">
            <span class="sg-section-title">{{ catLabel[activeCategory] }}</span>
            <span class="sg-section-count">{{ filteredMenus.length }} item</span>
          </div>

          <div v-if="filteredMenus.length === 0" class="sg-empty">
            <span style="font-size: 40px;">😔</span>
            <p>Tidak ada menu ditemukan</p>
          </div>

          <div v-else class="sg-grid">
            <div
              v-for="menu in filteredMenus"
              :key="menu.id"
              class="sg-card"
              @click="openDetail(menu)"
            >
              <div class="sg-card-img-wrap">
                <img
                  :src="getImageUrl(menu.image_path || menu.image)"
                  class="sg-card-img"
                  :alt="menu.name"
                  @error="handleImgError($event)"
                />
                <div v-if="menu.is_favorite" class="sg-badge sg-badge--fav">❤️ Favorit</div>
                <div v-else-if="menu.is_popular" class="sg-badge sg-badge--pop">🔥 Populer</div>
              </div>
              <div class="sg-card-body">
                <p class="sg-card-name">{{ menu.name }}</p>
                <p class="sg-card-desc">{{ menu.description }}</p>
                <div class="sg-card-footer">
                  <span class="sg-price">Rp {{ Number(menu.price).toLocaleString('id-ID') }}</span>
                  <button
                    class="sg-add-btn"
                    :class="{ added: isInCart(menu.id) }"
                    @click.stop="addToCart(menu)"
                    :aria-label="'Tambah ' + menu.name"
                  >
                    <v-icon size="16">{{ isInCart(menu.id) ? 'mdi-check' : 'mdi-plus' }}</v-icon>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </template>

      </div>

      <!-- Floating Cart Bar -->
      <transition name="floater">
        <div v-if="totalItems > 0" class="sg-floater" @click="$router.push('/order')">
          <div class="sg-floater-left">
            <span class="sg-floater-count">{{ totalItems }}</span>
            <span class="sg-floater-text">Lihat Pesanan</span>
          </div>
          <span class="sg-floater-price">Rp {{ subtotal.toLocaleString('id-ID') }}</span>
        </div>
      </transition>

      <!-- Detail Modal -->
      <v-dialog v-model="detailOpen" max-width="520" scrollable>
        <v-card v-if="selectedMenu" class="sg-modal-card" rounded="xl">
          <div class="sg-modal-img-wrap">
            <img
              :src="getImageUrl(selectedMenu.image_path || selectedMenu.image)"
              class="sg-modal-img"
              :alt="selectedMenu.name"
              @error="handleImgError($event)"
            />
            <button class="sg-modal-close" @click="detailOpen = false">
              <v-icon size="20">mdi-close</v-icon>
            </button>
            <div v-if="selectedMenu.is_favorite" class="sg-modal-badge sg-badge--fav">❤️ Favorit</div>
            <div v-else-if="selectedMenu.is_popular" class="sg-modal-badge sg-badge--pop">🔥 Populer</div>
          </div>
          <v-card-text style="padding: 20px 24px 0;">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; margin-bottom:6px;">
              <h2 class="sg-modal-name">{{ selectedMenu.name }}</h2>
              <span class="sg-modal-price">Rp {{ Number(selectedMenu.price).toLocaleString('id-ID') }}</span>
            </div>
            <p class="sg-modal-desc">{{ selectedMenu.description }}</p>
            <v-divider class="my-3" />
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:16px;">
              <span style="font-size:14px; color:#5F5E5A; font-weight:500;">Jumlah</span>
              <div class="sg-qty">
                <button class="sg-qty-btn" @click="modalQty = Math.max(1, modalQty - 1)">
                  <v-icon size="16">mdi-minus</v-icon>
                </button>
                <span class="sg-qty-num">{{ modalQty }}</span>
                <button class="sg-qty-btn" @click="modalQty++">
                  <v-icon size="16">mdi-plus</v-icon>
                </button>
              </div>
            </div>
            <div style="margin-bottom:20px;">
              <label style="font-size:13px; color:#5F5E5A; font-weight:500; display:block; margin-bottom:6px;">Catatan Pesanan</label>
              <textarea
                v-model="orderNote"
                class="sg-notes"
                rows="2"
                placeholder="Misal: tanpa es, gula sedikit..."
              />
            </div>
          </v-card-text>
          <v-card-actions style="padding: 0 24px 24px;">
            <button class="sg-modal-add-btn" @click="addFromModal">
              <v-icon start size="18">mdi-cart-plus</v-icon>
              Tambahkan • Rp {{ (Number(selectedMenu.price) * modalQty).toLocaleString('id-ID') }}
            </button>
          </v-card-actions>
        </v-card>
      </v-dialog>

    </v-main>
  </v-app>
</template>

<script>
import { onMounted, reactive, ref, computed } from 'vue'
import axios from 'axios'
import { useCart } from '../composables/useCart'

const categories = ['minuman', 'makanan', 'dessert']
const catLabel = { minuman: 'Minuman', makanan: 'Makanan', dessert: 'Dessert' }
const tagFilters = [
  { label: 'Semua', value: '' },
  { label: '❤️ Favorit', value: 'favorite' },
  { label: '🔥 Populer', value: 'popular' },
]

export default {
  name: 'MenuView',
  setup() {
    const activeCategory = ref('minuman')
    const menus = reactive({ minuman: [], makanan: [], dessert: [] })
    const errorMessage = ref('')
    const loading = ref(true)
    const searchQuery = ref('')
    const activeTag = ref('')
    const detailOpen = ref(false)
    const selectedMenu = ref(null)
    const modalQty = ref(1)
    const orderNote = ref('')

    // ✅ Pakai struktur useCart asli: cart, addToCart, totalItems, subtotal
    const { cart, addToCart, totalItems, subtotal } = useCart()

    // ✅ isInCart pakai menu_id (sesuai useCart asli)
    const isInCart = (menuId) => cart.value.some(item => item.menu_id === menuId)

    // ✅ cartTotal dari subtotal (computed dari useCart asli)
    const filteredMenus = computed(() => {
      return (menus[activeCategory.value] || []).filter(m => {
        let matchTag = true
        if (activeTag.value === 'favorite') matchTag = !!m.is_favorite
        else if (activeTag.value === 'popular') matchTag = !!m.is_popular

        const q = searchQuery.value.toLowerCase()
        const matchSearch = !q ||
          m.name.toLowerCase().includes(q) ||
          (m.description || '').toLowerCase().includes(q)

        return matchTag && matchSearch
      })
    })

    const fetchMenus = async () => {
      loading.value = true
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/menus')
        categories.forEach(cat => (menus[cat] = []))
        const data = response.data
        if (Array.isArray(data)) {
          data.forEach(menu => {
            const cat = String(menu.category || '').trim().toLowerCase()
            if (categories.includes(cat)) menus[cat].push(menu)
          })
        } else {
          categories.forEach(cat => { menus[cat] = data[cat] || [] })
        }
      } catch (error) {
        console.error('API Error:', error)
        errorMessage.value = 'Gagal memuat katalog menu. Pastikan backend berjalan di 127.0.0.1:8000.'
      } finally {
        loading.value = false
      }
    }

    const getImageUrl = (imagePath) =>
      imagePath
        ? `http://127.0.0.1:8000/images/${imagePath}`
        : 'https://placehold.co/400x300/E1F5EE/085041?text=Segartji'

    const handleImgError = (e) => {
      e.target.src = 'https://placehold.co/400x300/E1F5EE/085041?text=Segartji'
    }

    const openDetail = (menu) => {
      selectedMenu.value = menu
      modalQty.value = 1
      orderNote.value = ''
      detailOpen.value = true
    }

    const addFromModal = () => {
      // Tambah sesuai qty yang dipilih di modal
      for (let i = 0; i < modalQty.value; i++) {
        addToCart({ ...selectedMenu.value, note: orderNote.value })
      }
      detailOpen.value = false
    }

    onMounted(fetchMenus)

    return {
      activeCategory, categories, catLabel, tagFilters,
      menus, totalItems, subtotal,
      errorMessage, loading,
      searchQuery, activeTag,
      filteredMenus, isInCart,
      detailOpen, selectedMenu, modalQty, orderNote,
      getImageUrl, handleImgError,
      addToCart, openDetail, addFromModal,
    }
  },
}
</script>

<style scoped>
.sg-hero {
  background: linear-gradient(150deg, #0F6E56 0%, #085041 55%, #04342C 100%);
  padding: 28px 0 32px;
  position: relative;
  overflow: hidden;
}
.sg-hero-orb { position: absolute; border-radius: 50%; pointer-events: none; }
.sg-hero-orb--1 { width: 300px; height: 300px; background: rgba(255,255,255,0.04); top: -80px; right: -60px; }
.sg-hero-orb--2 { width: 140px; height: 140px; background: rgba(93,202,165,0.08); top: 60px; right: 80px; }
.sg-hero-inner { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
.sg-hero-tag {
  display: inline-block;
  background: rgba(159,225,203,0.18);
  color: #9FE1CB;
  font-size: 11px; font-weight: 500;
  letter-spacing: 0.8px; text-transform: uppercase;
  padding: 4px 12px; border-radius: 20px; margin-bottom: 12px;
}
.sg-hero-title {
  font-family: 'Playfair Display', serif;
  font-size: 32px; font-weight: 700;
  color: #E1F5EE; line-height: 1.2; margin: 0 0 8px;
}
.sg-hero-title em { color: #5DCAA5; font-style: italic; }
.sg-hero-sub { color: rgba(225,245,238,0.6); font-size: 14px; margin: 0 0 18px; line-height: 1.5; max-width: 360px; }
.sg-pills { display: flex; gap: 8px; flex-wrap: wrap; }
.sg-pill {
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.15);
  color: #9FE1CB; font-family: 'DM Sans', sans-serif;
  font-size: 13px; padding: 6px 14px; border-radius: 20px;
  cursor: pointer; transition: all 0.2s;
}
.sg-pill.active, .sg-pill:hover { background: #1D9E75; border-color: #1D9E75; color: #E1F5EE; }

.sg-content-wrap { max-width: 1100px; margin: 0 auto; padding: 20px 16px 120px; }

.sg-search-wrap { position: relative; margin-bottom: 16px; }
.sg-search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: #888780 !important; pointer-events: none; }
.sg-search {
  width: 100%; box-sizing: border-box;
  background: #fff; border: 1px solid #D3D1C7; border-radius: 14px;
  padding: 12px 14px 12px 42px;
  font-family: 'DM Sans', sans-serif; font-size: 14px; color: #2C2C2A;
  outline: none; transition: border 0.2s;
}
.sg-search:focus { border-color: #1D9E75; }

.sg-tabs { display: flex; gap: 8px; margin-bottom: 18px; overflow-x: auto; scrollbar-width: none; }
.sg-tabs::-webkit-scrollbar { display: none; }
.sg-tab {
  background: #fff; border: 1px solid #D3D1C7; color: #5F5E5A;
  font-family: 'DM Sans', sans-serif; font-size: 13px;
  padding: 8px 20px; border-radius: 20px; cursor: pointer; white-space: nowrap; transition: all 0.2s;
}
.sg-tab.active { background: #085041; border-color: #085041; color: #E1F5EE; font-weight: 500; }

.sg-section-header { display: flex; align-items: baseline; gap: 10px; margin-bottom: 14px; }
.sg-section-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #085041; }
.sg-section-count { font-size: 13px; color: #888780; }

/* Responsive Grid */
.sg-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; padding-bottom: 20px; }
@media (min-width: 600px) { .sg-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; } }
@media (min-width: 960px) { .sg-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; } }
@media (min-width: 600px) { .sg-hero-title { font-size: 38px; } }
@media (min-width: 960px) { .sg-hero-title { font-size: 44px; } }

.sg-skeleton {
  height: 240px; border-radius: 16px;
  background: linear-gradient(90deg, #E8E6DF 25%, #F1EFE8 50%, #E8E6DF 75%);
  background-size: 200% 100%; animation: shimmer 1.4s infinite;
}
@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

.sg-empty { text-align: center; padding: 56px 0; color: #888780; font-size: 15px; grid-column: 1 / -1; }

.sg-card {
  background: #fff; border-radius: 16px; border: 1px solid #E8E6DF;
  overflow: hidden; cursor: pointer; transition: transform 0.18s;
}
.sg-card:hover { transform: translateY(-3px); }
.sg-card-img-wrap { position: relative; }
.sg-card-img { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; background: #E1F5EE; }
.sg-badge { position: absolute; top: 8px; left: 8px; font-size: 11px; font-weight: 500; padding: 3px 8px; border-radius: 10px; }
.sg-badge--fav { background: #FAEEDA; color: #633806; }
.sg-badge--pop { background: #EF9F27; color: #412402; }
.sg-card-body { padding: 10px 12px 14px; }
.sg-card-name { font-size: 13px; font-weight: 500; color: #2C2C2A; margin: 0 0 4px; line-height: 1.3; }
.sg-card-desc { font-size: 12px; color: #888780; margin: 0 0 10px; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.sg-card-footer { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
.sg-price { font-family: 'Playfair Display', serif; font-size: 13px; font-weight: 700; color: #0F6E56; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sg-add-btn {
  width: 30px; height: 30px; border-radius: 50%;
  background: #085041; border: none; color: #E1F5EE;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: background 0.15s, transform 0.1s; flex-shrink: 0;
}
.sg-add-btn:hover { background: #0F6E56; }
.sg-add-btn:active { transform: scale(0.9); }
.sg-add-btn.added { background: #1D9E75; }

.sg-floater {
  position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
  width: calc(100% - 32px); max-width: 600px;
  background: #085041; border-radius: 18px; padding: 14px 20px;
  display: flex; align-items: center; justify-content: space-between;
  cursor: pointer; z-index: 50; transition: background 0.2s;
  box-shadow: 0 8px 32px rgba(8,80,65,0.3);
}
.sg-floater:hover { background: #0F6E56; }
.sg-floater-left { display: flex; align-items: center; gap: 10px; }
.sg-floater-count { background: #EF9F27; color: #412402; font-size: 12px; font-weight: 500; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
.sg-floater-text { color: #E1F5EE; font-size: 14px; font-weight: 500; }
.sg-floater-price { font-family: 'Playfair Display', serif; font-size: 15px; font-weight: 700; color: #9FE1CB; }
.floater-enter-active, .floater-leave-active { transition: all 0.3s ease; }
.floater-enter-from, .floater-leave-to { opacity: 0; transform: translateX(-50%) translateY(20px); }

.sg-modal-card { overflow: hidden; font-family: 'DM Sans', sans-serif; }
.sg-modal-img-wrap { position: relative; }
.sg-modal-img { width: 100%; height: 220px; object-fit: cover; display: block; background: #E1F5EE; }
.sg-modal-close {
  position: absolute; top: 12px; right: 12px;
  background: rgba(0,0,0,0.35); border: none;
  width: 32px; height: 32px; border-radius: 50%;
  cursor: pointer; display: flex; align-items: center; justify-content: center; color: #fff;
}
.sg-modal-badge { position: absolute; bottom: 12px; left: 12px; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 10px; }
.sg-modal-name { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #085041; margin: 0; line-height: 1.2; flex: 1; }
.sg-modal-price { font-family: 'Playfair Display', serif; font-size: 17px; font-weight: 700; color: #0F6E56; white-space: nowrap; }
.sg-modal-desc { font-size: 14px; color: #5F5E5A; line-height: 1.6; margin: 0; }

.sg-qty { display: flex; align-items: center; gap: 12px; }
.sg-qty-btn { width: 32px; height: 32px; border-radius: 50%; border: 1px solid #D3D1C7; background: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
.sg-qty-btn:hover { border-color: #085041; color: #085041; }
.sg-qty-num { font-size: 16px; font-weight: 500; min-width: 20px; text-align: center; color: #2C2C2A; }

.sg-notes { width: 100%; box-sizing: border-box; border: 1px solid #D3D1C7; border-radius: 10px; padding: 10px 12px; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #2C2C2A; resize: none; outline: none; transition: border 0.2s; }
.sg-notes:focus { border-color: #1D9E75; }

.sg-modal-add-btn {
  width: 100%; background: #085041; color: #E1F5EE; border: none;
  border-radius: 14px; padding: 14px 20px;
  font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: background 0.2s;
}
.sg-modal-add-btn:hover { background: #0F6E56; }
</style>