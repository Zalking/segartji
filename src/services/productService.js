import api from "./api";
import { bestSellerProducts } from "@/data/homeData";

export const productService = {
  async getProducts() {
    try {
      const { data } = await api.get("/products");
      return data;
    } catch {
      return bestSellerProducts;
    }
  },
  async getBestSellers() {
    try {
      const { data } = await api.get("/products/best-sellers");
      return data;
    } catch {
      return bestSellerProducts;
    }
  },
};
