import { createRouter, createWebHistory } from '@ionic/vue-router'

import TabsPage from '../views/TabsPage.vue'
import HomePage from '../views/HomePage.vue'
import CartPage from '../views/CartPage.vue'
import CheckoutPage from '../views/CheckoutPage.vue'
import StatusPage from '../views/StatusPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/tabs/home'
  },
  {
    path: '/tabs',
    component: TabsPage,
    children: [
      {
        path: '',
        redirect: '/tabs/home'
      },
      {
        path: 'home',
        component: HomePage
      },
      {
        path: 'cart',
        component: CartPage
      },
      {
        path: 'checkout',
        component: CheckoutPage
      },
      {
        path: 'status',
        component: StatusPage
      },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
