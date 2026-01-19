import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { login as loginApi, getCurrentUserInfo } from '@/api/user'
import { setToken, getToken, setUserInfo, getUserInfo, removeToken, removeUserInfo } from '@/utils/auth'

export const useUserStore = defineStore('user', () => {
  // 状态
  const token = ref(getToken() || '')
  const userInfo = ref(getUserInfo() || null)
  const loading = ref(false)

  // 计算属性
  const isLogin = computed(() => !!token.value)
  const roleLevel = computed(() => userInfo.value?.roleLevel || 0)
  const roleName = computed(() => userInfo.value?.roleName || '')
  const roleCode = computed(() => userInfo.value?.roleCode || '')
  const avatar = computed(() => userInfo.value?.avatarUrl || '')
  const username = computed(() => userInfo.value?.username || '')
  const nickname = computed(() => userInfo.value?.nickname || '')

  // 方法
  /**
   * 登录
   */
  async function login(credentials) {
    try {
      loading.value = true
      const res = await loginApi(credentials)
      
      token.value = res.data.token
      userInfo.value = res.data.userInfo
      
      // 保存到本地存储
      setToken(res.data.token)
      setUserInfo(res.data.userInfo)
      
      return Promise.resolve(res)
    } catch (error) {
      return Promise.reject(error)
    } finally {
      loading.value = false
    }
  }

  /**
   * 获取当前用户信息
   */
  async function fetchUserInfo() {
    try {
      const res = await getCurrentUserInfo()
      userInfo.value = res.data
      setUserInfo(res.data)
      return Promise.resolve(res)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  /**
   * 退出登录
   */
  function logout() {
    token.value = ''
    userInfo.value = null
    removeToken()
    removeUserInfo()
  }

  /**
   * 更新用户信息
   */
  function updateUserInfo(newUserInfo) {
    userInfo.value = { ...userInfo.value, ...newUserInfo }
    setUserInfo(userInfo.value)
  }

  /**
   * 判断是否有权限（基于角色等级）
   */
  function hasPermission(threshold) {
    return roleLevel.value >= threshold
  }

  return {
    // 状态
    token,
    userInfo,
    loading,
    // 计算属性
    isLogin,
    roleLevel,
    roleName,
    roleCode,
    avatar,
    username,
    nickname,
    // 方法
    login,
    fetchUserInfo,
    logout,
    updateUserInfo,
    hasPermission
  }
}, {
  persist: true // 开启持久化
})
