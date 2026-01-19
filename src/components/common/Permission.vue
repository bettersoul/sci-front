<template>
  <slot v-if="hasPermission" />
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '@/stores/user'

const props = defineProps({
  // 所需最低权限等级
  level: {
    type: Number,
    default: 0
  },
  // 使用自定义判断函数
  customCheck: {
    type: Function,
    default: null
  }
})

const userStore = useUserStore()

// 判断是否有权限
const hasPermission = computed(() => {
  if (props.customCheck) {
    return props.customCheck(userStore.roleLevel)
  }
  return userStore.roleLevel >= props.level
})
</script>
