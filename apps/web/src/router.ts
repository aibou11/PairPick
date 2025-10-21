import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { supabase } from './lib/supabase'
import { IS_DEMO } from './lib/env'
import Auth from './pages/Auth.vue'
import PairSetup from './pages/PairSetup.vue'
import Home from './pages/Home.vue'
import RestaurantDetail from './pages/RestaurantDetail.vue'
import Settings from './pages/Settings.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/home' },
  { path: '/auth', component: Auth },
  { path: '/pair', component: PairSetup },
  { path: '/home', component: Home },
  { path: '/r/:id', component: RestaurantDetail },
  { path: '/settings', component: Settings }
]

const router = createRouter({
  history: createWebHistory('/'),
  routes
})

router.beforeEach(async (to) => {
  if (IS_DEMO) return true
  const { data: { session } } = await supabase.auth.getSession()
  const authed = !!session
  const publicPaths = ['/auth', '/pair']
  if (!authed && !publicPaths.includes(to.path)) return '/auth'
})

export default router
