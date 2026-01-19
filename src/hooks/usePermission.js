import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

/**
 * 权限判断 hook
 * @param {number} threshold - 需要的权限等级阈值
 * @returns {object} 权限相关的响应式数据和方法
 */
export function usePermission(threshold) {
  const userStore = useUserStore()
  
  // 判断是否有权限
  const hasPermission = computed(() => {
    if (!threshold) return true
    return userStore.roleLevel >= threshold
  })
  
  // 判断是否是超级管理员
  const isSuperAdmin = computed(() => userStore.roleLevel === 100)
  
  // 判断是否是系统管理员
  const isSysAdmin = computed(() => userStore.roleLevel >= 90)
  
  // 判断是否是校级领导
  const isSchoolLeader = computed(() => userStore.roleLevel >= 80)
  
  // 判断是否是科研处管理员
  const isResearchOfficeAdmin = computed(() => userStore.roleLevel >= 60)
  
  // 判断是否是院系科研管理员
  const isDeptResearchAdmin = computed(() => userStore.roleLevel >= 40)
  
  // 判断是否是科研人员（教授/教师/学生）
  const isResearcher = computed(() => userStore.roleLevel >= 20)
  
  return {
    hasPermission,
    isSuperAdmin,
    isSysAdmin,
    isSchoolLeader,
    isResearchOfficeAdmin,
    isDeptResearchAdmin,
    isResearcher,
    roleLevel: computed(() => userStore.roleLevel),
    roleName: computed(() => userStore.roleName)
  }
}
