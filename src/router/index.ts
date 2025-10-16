import { createRouter, createWebHistory } from 'vue-router'
import BookingPage from '../views/BookingPage.vue'
import HomePage from '../views/HomePage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/booking',
      name: 'booking',
      component: BookingPage,
    },
  ],
})

export default router
