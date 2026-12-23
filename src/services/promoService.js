import api from "./api";
import { promoSlides } from "@/data/homeData";

export const promoService = {
  async getPromotions() {
    try {
      const { data } = await api.get("/promotions");
      return data;
    } catch {
      return promoSlides;
    }
  },
};
