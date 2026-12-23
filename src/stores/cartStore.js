import { computed, ref, watch } from "vue";
import { defineStore } from "pinia";

const storageKey = "segartji_cart";

const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
};

export const useCartStore = defineStore("cart", () => {
  const items = ref(readCart());

  const cartCount = computed(() =>
    items.value.reduce((total, item) => total + item.quantity, 0),
  );

  const cartSubtotal = computed(() =>
    items.value.reduce((total, item) => total + Number(item.price || 0) * item.quantity, 0),
  );

  const totalItems = cartCount;
  const subtotal = cartSubtotal;

  const addItem = (product) => {
    const productId = product.id ?? product.menu_id;
    const existing = items.value.find((item) => item.id === productId);

    if (existing) {
      existing.quantity += 1;
      return;
    }

    items.value.push({
      id: productId,
      menu_id: productId,
      slug: product.slug,
      name: product.name,
      price: Number(product.price || product.promoPrice || 0),
      image_path: product.image_path,
      image: product.image,
      quantity: 1,
    });
  };

  const removeItem = (productId) => {
    items.value = items.value.filter((item) => item.id !== productId && item.menu_id !== productId);
  };

  const increaseQuantity = (productId) => {
    const item = items.value.find((cartItem) => cartItem.id === productId || cartItem.menu_id === productId);
    if (item) item.quantity += 1;
  };

  const decreaseQuantity = (productId) => {
    const item = items.value.find((cartItem) => cartItem.id === productId || cartItem.menu_id === productId);
    if (!item) return;
    item.quantity -= 1;
    if (item.quantity <= 0) removeItem(productId);
  };

  const clearCart = () => {
    items.value = [];
  };

  watch(
    items,
    (value) => {
      localStorage.setItem(storageKey, JSON.stringify(value));
    },
    { deep: true },
  );

  return {
    items,
    totalItems,
    subtotal,
    cartCount,
    cartSubtotal,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  };
});
