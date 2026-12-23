import { ref } from "vue";
import { defineStore } from "pinia";
import { productService } from "@/services/productService";

export const useProductStore = defineStore("products", () => {
  const products = ref([]);
  const bestSellers = ref([]);
  const loading = ref(false);
  const error = ref("");

  const fetchBestSellers = async () => {
    loading.value = true;
    error.value = "";
    try {
      bestSellers.value = await productService.getBestSellers();
    } catch (err) {
      error.value = "Gagal memuat produk best seller.";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    products,
    bestSellers,
    loading,
    error,
    fetchBestSellers,
  };
});
