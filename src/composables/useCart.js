import { ref, computed } from 'vue'

const cart = ref(JSON.parse(localStorage.getItem('segartji_cart')) || [])

export function useCart() {
  
  const saveCart = () => {
    localStorage.setItem('segartji_cart', JSON.stringify(cart.value))
  }

  const addToCart = (menu) => {
    const existingItem = cart.value.find(item => item.menu_id === menu.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      cart.value.push({
        menu_id: menu.id,
        name: menu.name,
        price: menu.price,
        image_path: menu.image_path,
        quantity: 1
      })
    }
    saveCart()
  }

  const incrementQty = (menuId) => {
    const item = cart.value.find(item => item.menu_id === menuId)
    if (item) item.quantity++
    saveCart()
  }

  const decrementQty = (menuId) => {
    const item = cart.value.find(item => item.menu_id === menuId)
    if (item) {
      item.quantity--
      if (item.quantity <= 0) {
        cart.value = cart.value.filter(i => i.menu_id !== menuId)
      }
    }
    saveCart()
  }

  const clearCart = () => {
    cart.value = []
    saveCart()
  }

  const totalItems = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0))

  return {
    cart,
    addToCart,
    incrementQty,
    decrementQty,
    clearCart,
    totalItems,
    subtotal
  }
}