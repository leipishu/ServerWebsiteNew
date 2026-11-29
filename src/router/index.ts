import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { site } from '@/config/site'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/rules',
    name: 'rules',
    component: () => import('@/views/RulesView.vue'),
    meta: { title: '服务器准则' }
  },
  {
    path: '/notices',
    name: 'notices',
    component: () => import('@/views/NoticesView.vue'),
    meta: { title: '服务器公告' }
  },
  {
    path: '/records',
    name: 'records',
    component: () => import('@/views/RecordsView.vue'),
    meta: { title: '服务器备案' }
  },
  {
    path: '/tutorials',
    name: 'tutorials',
    component: () => import('@/views/TutorialsView.vue'),
    meta: { title: '服务器教程' }
  },
  {
    path: '/tutorials/:slug',
    name: 'tutorial-detail',
    component: () => import('@/views/TutorialDetailView.vue'),
    meta: { title: '教程' }
  },
  {
    path: '/troubleshooting',
    name: 'troubleshooting',
    component: () => import('@/views/TroubleshootingView.vue'),
    meta: { title: '常见错误解决' }
  },
  {
    path: '/machines',
    name: 'machines',
    component: () => import('@/views/MachinesView.vue'),
    meta: { title: '服务器机器' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: '页面不存在' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 96, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const pageTitle = to.meta.title as string | undefined
  document.title = pageTitle ? `${pageTitle} · ${site.name} 服务器` : `${site.name} 服务器`
})

export default router
