<template>
  <div class="main-layout" :class="{ dark: appStore.theme === 'dark' }">
    <!-- 侧边导航 -->
    <SideMenu :collapsed="appStore.sidebarCollapsed" />
    
    <!-- 主内容区 -->
    <div class="main-content" :class="{ 'sidebar-collapsed': appStore.sidebarCollapsed }">
      <!-- 顶部栏 -->
      <TopHeader />
      
      <!-- 页面内容 -->
      <div class="page-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from '@/stores/app'
import SideMenu from './SideMenu.vue'
import TopHeader from './TopHeader.vue'

const appStore = useAppStore()
</script>

<style scoped>
.main-layout {
  display: flex;
  width: 100%;
  height: 100vh;
  background-color: var(--bg-secondary);
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: var(--transition-base);
}

.page-wrapper {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
