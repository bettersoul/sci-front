<template>
  <div class="side-menu" :class="{ collapsed }">
    <!-- Logo区域 -->
    <div class="logo-wrapper">
      <div class="logo-icon">🔬</div>
      <div v-if="!collapsed" class="logo-text">科研管理系统</div>
    </div>

    <!-- 菜单 -->
    <el-menu
      :default-active="currentRoute"
      :collapse="collapsed"
      :unique-opened="true"
      class="menu"
      @select="handleMenuSelect"
    >
      <template v-for="menu in menuList" :key="menu.path">
        <Permission :level="menu.level">
          <el-menu-item :index="menu.path">
            <el-icon v-if="menu.icon">
              <component :is="menu.icon" />
            </el-icon>
            <template #title>{{ menu.title }}</template>
          </el-menu-item>
        </Permission>
      </template>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Permission from '@/components/common/Permission.vue'
import { HomeFilled, User, Key } from '@element-plus/icons-vue'

const props = defineProps({
  collapsed: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()
const route = useRoute()

// 当前路由
const currentRoute = computed(() => route.path)

// 菜单列表（根据角色权限动态渲染）
const menuList = computed(() => {
  return [
    {
      path: '/dashboard',
      title: '首页',
      icon: HomeFilled,
      level: 1 // 所有登录用户可访问
    },
    {
      path: '/user/list',
      title: '用户管理',
      icon: User,
      level: 40 // 院系科研管理员及以上
    },
    {
      path: '/role/list',
      title: '角色管理',
      icon: Key,
      level: 60 // 科研处管理员及以上
    }
  ]
})

// 菜单选择
function handleMenuSelect(path) {
  router.push(path)
}
</script>

<style scoped>
.side-menu {
  width: 200px;
  background-color: var(--primary-color);
  color: white;
  display: flex;
  flex-direction: column;
  transition: var(--transition-base);
}

.side-menu.collapsed {
  width: 64px;
}

/* Logo区域 */
.logo-wrapper {
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: var(--transition-base);
}

.collapsed .logo-wrapper {
  justify-content: center;
  padding: 0;
}

.logo-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.logo-text {
  margin-left: 12px;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
}

/* 菜单 */
.menu {
  flex: 1;
  border: none;
  background-color: transparent;
  overflow-y: auto;
  overflow-x: hidden;
}

/* 暗色模式下的菜单样式调整 */
.dark .side-menu {
  background-color: var(--primary-dark);
}
</style>

<style>
/* 覆盖 Element Plus 菜单样式 */
.side-menu .el-menu {
  background-color: transparent !important;
}

.side-menu .el-menu-item {
  color: rgba(255, 255, 255, 0.85);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.side-menu .el-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1) !important;
  color: white;
}

.side-menu .el-menu-item.is-active {
  background-color: rgba(255, 255, 255, 0.2) !important;
  color: white;
  font-weight: 600;
}
</style>
