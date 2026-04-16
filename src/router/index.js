import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/login', component: () => import('../views/Login/index.vue') },
  {
    path: '/',
    component: () => import('../layouts/Layout.vue'),
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', component: () => import('../views/Dashboard/index.vue') },
      { path: 'k8s', component: () => import('../views/K8sConsole/index.vue') },
      { path: 'monitor', component: () => import('../views/Monitor/index.vue') },
      { path: 'ai', component: () => import('../views/AIChat/index.vue') },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 登录拦截
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (!token && to.path !== '/login') return next('/login')
  next()
})

export default router
