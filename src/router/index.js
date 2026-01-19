import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

// 路由配置
const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
      requireAuth: false
    }
  },
  {
    path: '/',
    component: () => import('@/components/layout/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: {
          title: '首页',
          requireAuth: true,
          requireLevel: 1
        }
      },
      {
        path: '/user/list',
        name: 'UserList',
        component: () => import('@/views/user/UserList.vue'),
        meta: {
          title: '用户列表',
          requireAuth: true,
          requireLevel: 40
        }
      },
      {
        path: '/role/list',
        name: 'RoleList',
        component: () => import('@/views/role/RoleList.vue'),
        meta: {
          title: '角色列表',
          requireAuth: true,
          requireLevel: 60
        }
      },
      {
        path: '/profile',
        name: 'Profile',
        component: () => import('@/views/profile/index.vue'),
        meta: {
          title: '个人中心',
          requireAuth: true,
          requireLevel: 1
        }
      }
    ]
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 科研管理系统` : '科研管理系统'

  // 不需要认证的页面直接放行
  if (!to.meta.requireAuth) {
    next()
    return
  }

  // 检查是否登录
  if (!userStore.isLogin) {
    ElMessage.warning('请先登录')
    next('/login')
    return
  }

  // 检查权限等级
  if (to.meta.requireLevel && userStore.roleLevel < to.meta.requireLevel) {
    ElMessage.error('没有权限访问该页面')
    next('/dashboard')
    return
  }

  next()
})

export default router
