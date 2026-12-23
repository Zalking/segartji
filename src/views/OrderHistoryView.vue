<template>
  <v-container style="max-width: 600px;">
    <h2 class="text-h5 font-weight-bold mb-4">Riwayat Pesanan</h2>
    
    <v-text-field 
      v-model="search" 
      label="Cari nomor invoice atau nama..." 
      variant="outlined" 
      prepend-inner-icon="mdi-magnify"
      @keyup.enter="fetchOrders"
    ></v-text-field>

    <v-card v-for="order in orders" :key="order.id" class="mb-3 pa-4 rounded-xl">
      <div class="d-flex justify-space-between align-center">
        <div>
          <div class="font-weight-bold text-teal-darken-3">{{ order.invoice_number }}</div>
          <div class="text-caption">{{ order.created_at }}</div>
        </div>
        <v-chip :color="order.status === 'success' ? 'green' : 'orange'">
          {{ order.status.toUpperCase() }}
        </v-chip>
      </div>
      <v-divider class="my-2"></v-divider>
      <div class="d-flex justify-space-between font-weight-bold">
        <span>Total:</span>
        <span>Rp {{ order.total_amount.toLocaleString('id-ID') }}</span>
      </div>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const orders = ref([]);
const search = ref('');

const fetchOrders = async () => {
  // Panggil API Backend untuk ambil data order
  const response = await axios.get(`http://127.0.0.1:8000/api/orders?search=${search.value}`);
  orders.value = response.data;
};

onMounted(fetchOrders);
</script>