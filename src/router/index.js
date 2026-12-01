import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'

import Landing from '../views/Landing.vue'
import MetroHome from '../views/MetroHome.vue'
import Demo from '../views/Demo.vue'
import TripCharting from '../views/TripCharting.vue'
import TripChartingBlue from '../views/TripChartingBlue.vue'
import TripChartingGreen from '../views/TripChartingGreen.vue'
import TripChartingPink from '../views/TripChartingPink.vue'
import TripChartingStatus from '../views/TripChartingStatus.vue'
import DownloadTripChart from '../views/DownloadTripChart.vue'
import SelectLine from '../views/SelectLine.vue'
import Faq from '@/views/Faq.vue'
import ContactUs from '@/views/ContactUs.vue'
import Disclaimer from '@/views/Disclaimer.vue'
import PrivacyPolicy from '@/views/PrivacyPolicy.vue'
import ExecutionControlPage from '../views/ExecutionControlPage.vue'
import LiveNoticeBoardPage from '../views/LiveNoticeBoardPage.vue'
import signup from '@/views/signup.vue'

const routes = [

  { path: '/', name: 'Landing', component: Landing },
  { path: '/metro-home', name: 'MetroHome', component: MetroHome, meta: {requiresAuth: true}  },
  { path: '/demo', name: 'Demo', component: Demo, meta: {requiresAuth: true} },
  { path: '/faq', component: Faq, meta: {requiresAuth: true}  },
  { path: '/contact-us', component: ContactUs, meta: {requiresAuth: true} },
  { path: '/disclaimer', component: Disclaimer, meta: {requiresAuth: true} },
  { path: '/privacy-policy', component: PrivacyPolicy, meta: {requiresAuth: true} },
  { path: '/trip-charting-red', name: 'TripCharting', component: TripCharting, meta: { requiresAuth: true }},
  { path: '/trip-charting-blue', name: 'TripChartingBlue', component: TripChartingBlue, meta: { requiresAuth: true }},
  { path: '/trip-charting-green', name: 'TripChartingGreen', component: TripChartingGreen, meta: { requiresAuth: true }},
  { path: '/trip-charting-pink', name: 'TripChartingPink', component: TripChartingPink, meta: { requiresAuth: true }},
  { path: '/execution-control', name: 'ExecutionControlPage', component: ExecutionControlPage, meta: { requiresAuth: true }},
  { path: '/live-notice-board', name: 'LiveNoticeBoardPage', component: LiveNoticeBoardPage, meta: { requiresAuth: true }},
  // { path: '/signup', name: 'signup', component: signup, meta: { requiresAuth: true, allowedEmails: ['css_admin@dmrc.org'] }},
  { path: '/signup', name: 'signup', component: signup, meta: { requiresAuth: true }},
  // { path: '/trip-charting-status', name: 'TripChartingStatus', component: TripChartingStatus, meta: { requiresAuth: true }},
  { 
    path: '/trip-charting-status/:executionId', 
    name: 'TripChartingStatus', 
    component: TripChartingStatus, 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/download-trip-chart', 
    name: 'DownloadTripChart', 
    component: DownloadTripChart, 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/select-line', 
    name: 'SelectLine', 
    component: SelectLine, 
    meta: { requiresAuth: true } 
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()
    authStore.initFromStorage()
    const userEmail = authStore.user
    
    // Check whether route requires authentication
    if (to.meta.requiresAuth && !authStore.isLoggedIn) {
        return next("/");
    }

    // Prevent authenticated users from opening login page
    if (to.path === "/login" && authStore.isLoggedIn) {
        return next("/metro-home");
    }

     // Specific email authorization
    if (
      to.meta.allowedEmails &&
      !to.meta.allowedEmails.includes(userEmail.email) &&
      authStore.isLoggedIn
    ) {
      return next('/metro-home')
    }

    next();
});


export default router
