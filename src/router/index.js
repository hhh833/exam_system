// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import SubjectSelect from '../views/SubjectSelect.vue'
import Search from '../views/Search.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Profile from '../views/Profile.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/select-subject', component: SubjectSelect },
  { path: '/search', component: Search },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/profile', component: Profile }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ✅ 单一路由守卫
router.beforeEach((to, from, next) => {
  const isLoggedIn = !!localStorage.getItem('user_token')

  // 1. 哪些页面需要登录？
  const requiresAuth = ['/select-subject', '/search', '/profile'].includes(to.path)

  // 2. 哪些页面是“已登录后禁止访问”的？（如登录、注册页）
  const guestOnly = ['/login', '/register'].includes(to.path)

  // 情况一：需要登录但未登录 → 跳转登录
  if (requiresAuth && !isLoggedIn) {
    next('/login')
  }
  // 情况二：已登录却去登录/注册页 → 跳回首页
  else if (guestOnly && isLoggedIn) {
    next('/')
  }
  // 其他情况：放行（包括访问首页 /）
  else {
    next()
  }
})

export default router
