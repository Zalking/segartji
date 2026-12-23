<template>
  <v-app class="bg-grey-lighten-4">
    <v-app-bar color="teal-darken-2" elevation="2">
      <v-btn icon @click="goBack">
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <v-app-bar-title class="font-weight-bold">Keranjang Segartji</v-app-bar-title>
    </v-app-bar>

    <v-main class="mx-auto px-4 py-6" style="max-width: 800px; width: 100%;">
      
      <v-card v-if="cart.length === 0" class="rounded-xl pa-8 text-center elevation-2 mt-4">
        <v-icon size="80" color="grey-lighten-1" class="mb-4">mdi-cart-remove</v-icon>
        <h3 class="text-h6 text-grey-darken-1 mb-4">Keranjangmu masih kosong nih.</h3>
        <v-btn color="teal-darken-2" rounded="pill" @click="goBack" class="text-capitalize">
          Lihat Menu Segartji
        </v-btn>
      </v-card>

      <div v-else>
        <v-card class="rounded-xl pa-4 elevation-2 mb-4">
          <h3 class="text-subtitle-1 font-weight-bold mb-3 text-teal-darken-3">Rincian Pesanan</h3>
          <v-list class="bg-transparent">
            <v-list-item v-for="item in cart" :key="item.menu_id" class="px-0 mb-2 border-b">
              <v-list-item-title class="font-weight-bold text-body-1">{{ item.name }}</v-list-item-title>
              <v-list-item-subtitle class="text-teal-darken-4 font-weight-bold">
                Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}
              </v-list-item-subtitle>
              <template v-slot:append>
                <div class="d-flex align-center bg-grey-lighten-3 rounded-pill px-2 py-1">
                  <v-btn icon="mdi-minus" size="x-small" variant="text" color="teal-darken-2" @click="decrementQty(item.menu_id)"></v-btn>
                  <span class="mx-3 font-weight-bold text-body-1">{{ item.quantity }}</span>
                  <v-btn icon="mdi-plus" size="x-small" variant="text" color="teal-darken-2" @click="incrementQty(item.menu_id)"></v-btn>
                </div>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <v-card class="rounded-xl pa-4 elevation-2 mb-4">
          <h3 class="text-subtitle-1 font-weight-bold mb-3 text-teal-darken-3">Data Pemesan</h3>
          <v-text-field v-model="customer.name" label="Nama Lengkap" variant="outlined" density="comfortable" class="mb-2" color="teal" hide-details></v-text-field>
          <v-text-field v-model="customer.phone" label="Nomor Handphone" variant="outlined" density="comfortable" class="mb-2" color="teal" hide-details></v-text-field>
          <v-text-field v-model="customer.note" label="Catatan Tambahan" variant="outlined" density="comfortable" class="mb-2" color="teal" hide-details></v-text-field>
        </v-card>

        <v-card class="rounded-xl pa-4 elevation-2 mb-6 bg-teal-lighten-5">
          <div class="d-flex justify-space-between mb-2"><span>Subtotal:</span><strong>Rp {{ subtotal.toLocaleString('id-ID') }}</strong></div>
          <v-divider class="my-2"></v-divider>
          <div class="d-flex justify-space-between text-h6 font-weight-bold text-teal-darken-4">
            <span>Total Bayar:</span><span>Rp {{ subtotal.toLocaleString('id-ID') }}</span>
          </div>
        </v-card>

        <v-btn :disabled="!isFormValid || loading" color="teal-darken-2" size="x-large" block class="rounded-xl font-weight-bold text-capitalize" :loading="loading" @click="handleCheckout">
          <v-icon start>mdi-wallet</v-icon> Bayar Sekarang (Midtrans)
        </v-btn>
      </div>
    </v-main>
  </v-app>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useCart } from '../composables/useCart'

export default {
  setup() {
    const router = useRouter()
    const { cart, incrementQty, decrementQty, clearCart, subtotal } = useCart()
    
    const loading = ref(false)
    const customer = ref({ name: '', phone: '', note: '' })

    const isFormValid = computed(() => {
      return customer.value.name.trim() !== '' && customer.value.phone.trim() !== '' && cart.value.length > 0
    })

    const goBack = () => router.push('/')

    const handleCheckout = async () => {
      loading.value = true
      try {
        const payload = {
          customer_name: customer.value.name,
          customer_phone: customer.value.phone,
          note: customer.value.note,
          items: cart.value.map(item => ({ menu_id: item.menu_id, quantity: item.quantity }))
        }

        const response = await axios.post('http://127.0.0.1:8000/api/checkout', payload)
        
        window.snap.pay(response.data.snap_token, {
          onSuccess: () => {
            alert('Pesanan Segartji berhasil dibuat!');
            clearCart();
            customer.value = { name: '', phone: '', note: '' };
            router.push('/');
          },
          onClose: () => { loading.value = false; }
        })
      } catch (error) {
        alert('Gagal memproses pembayaran. Periksa koneksi server.')
        loading.value = false
      }
    }

    return { cart, incrementQty, decrementQty, subtotal, customer, loading, isFormValid, goBack, handleCheckout }
  }
}
</script>

<style scoped> .border-b { border-bottom: 1px solid #e0e0e0; } </style>