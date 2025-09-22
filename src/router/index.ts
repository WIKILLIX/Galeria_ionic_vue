import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/home/HomePage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home/home'
  },
  {
    path: '/home/',
    component: HomePage,
    children: [
      {
        path: '',
        redirect: '/home/home'
      },
      {
        path: 'home',
        component: () => import('@/views/home/DashBoard.vue')
      },
      {
        path: 'camera',
        component: () => import('@/views/camera/CameraPage.vue')
      },
      {
        path: 'gallery',
        component: () => import('@/views/gallery/GalleryPage.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
