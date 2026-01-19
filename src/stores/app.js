import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 主题：light | dark
  const theme = ref(localStorage.getItem('theme') || 'light')
  const sidebarCollapsed = ref(false)
  const loading = ref(false)

  // 切换主题
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  // 设置主题
  function setTheme(mode) {
    theme.value = mode
  }

  // 切换侧边栏
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  // 设置加载状态
  function setLoading(status) {
    loading.value = status
  }

  // 监听主题变化，更新到DOM
  watch(theme, (newTheme) => {
    localStorage.setItem('theme', newTheme)
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, { immediate: true })

  return {
    theme,
    sidebarCollapsed,
    loading,
    toggleTheme,
    setTheme,
    toggleSidebar,
    setLoading
  }
}, {
  persist: true
})
