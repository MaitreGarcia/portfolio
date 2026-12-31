import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProView from '../views/ProView.vue'
import LegalView from '../views/LegalView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/pro',
      name: 'pro',
      component: ProView,
    },
    {
      path: '/mentions-legales',
      name: 'legal',
      component: LegalView,
    },
  ],
})

export default router
