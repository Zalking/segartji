import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/menu',
      name: 'menu',
      component: () => import('../views/MenuCatalogView.vue')
    },
    {
      path: '/katalog-lama',
      name: 'legacy-menu',
      component: () => import('../views/MenuView.vue'),
      meta: { legacyLayout: true }
    },
    {
      path: '/order',
      name: 'order',
      alias: '/checkout',
      component: () => import('../views/OrderPage.vue'),
      meta: { legacyLayout: true }
    },
    {
      path: '/promo',
      name: 'promo',
      component: () => import('../views/PromoView.vue')
    },
    {
      path: '/menu/:slug',
      name: 'product-detail',
      component: () => import('../views/ProductDetailView.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/CartView.vue')
    }
  ]
})

export default router
