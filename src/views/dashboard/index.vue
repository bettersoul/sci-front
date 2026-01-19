<template>
  <div class="dashboard-container">
    <!-- 欢迎信息 -->
    <div class="welcome-card">
      <h1 class="welcome-title">
        欢迎回来，{{ userStore.nickname }}！
      </h1>
      <p class="welcome-subtitle">
        当前角色：{{ userStore.roleName }} | 权限等级：{{ userStore.roleLevel }}
      </p>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div v-for="stat in stats" :key="stat.title" class="stat-card">
        <div class="stat-icon" :style="{ backgroundColor: stat.color }">
          <el-icon :size="24" color="white">
            <component :is="stat.icon" />
          </el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-title">{{ stat.title }}</div>
        </div>
      </div>
    </div>

    <!-- 角色权限说明 -->
    <div class="permission-info-card">
      <h3 class="card-title">当前角色权限说明</h3>
      <div class="permission-list">
        <Permission :level="item.level" v-for="(item, index) in currentPermissions" :key="index">
          <div class="permission-item">
            <el-icon class="check-icon"><Check /></el-icon>
            <span class="permission-text">{{ item.text }}</span>
          </div>
        </Permission>
      </div>
    </div>

    <!-- 快速操作 -->
    <div class="quick-actions-card">
      <h3 class="card-title">快速操作</h3>
      <div class="action-grid">
        <Permission level="60">
          <el-button type="primary" @click="goToRoleList">
            <el-icon><Key /></el-icon>
            角色管理
          </el-button>
        </Permission>
        <Permission level="40">
          <el-button type="success" @click="goToUserList">
            <el-icon><User /></el-icon>
            用户管理
          </el-button>
        </Permission>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { User, Key, DataAnalysis, Check } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import Permission from '@/components/common/Permission.vue'

const router = useRouter()
const userStore = useUserStore()

// 统计数据
const stats = [
  {
    title: '系统用户',
    value: '0',
    icon: User,
    color: '#1890ff'
  },
  {
    title: '系统角色',
    value: '0',
    icon: Key,
    color: '#52c41a'
  },
  {
    title: '登录次数',
    value: userStore.userInfo?.loginCount || 0,
    icon: DataAnalysis,
    color: '#faad14'
  }
]

// 当前角色权限
const currentPermissions = computed(() => {
  const level = userStore.roleLevel
  const permissions = []

  if (level >= 1) {
    permissions.push({ level: 1, text: '查看首页仪表盘' })
  }
  if (level >= 40) {
    permissions.push({ level: 40, text: '用户管理（查看院系用户）' })
  }
  if (level >= 60) {
    permissions.push({ level: 60, text: '角色管理（查看所有角色）' })
  }
  if (level >= 90) {
    permissions.push({ level: 90, text: '用户管理（新增、编辑、删除）' })
  }
  if (level >= 100) {
    permissions.push({ level: 100, text: '角色管理（新增、编辑、删除）' })
  }

  return permissions
})

// 跳转到角色列表
function goToRoleList() {
  router.push('/role/list')
}

// 跳转到用户列表
function goToUserList() {
  router.push('/user/list')
}
</script>

<style scoped>
.dashboard-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* 欢迎卡片 */
.welcome-card {
  padding: 24px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-lg);
  margin-bottom: 20px;
}

.welcome-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.welcome-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 统计卡片 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-lg);
  transition: var(--transition-base);
}

.stat-card:hover {
  box-shadow: var(--shadow-md);
}

.stat-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.stat-title {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 权限说明卡片 */
.permission-info-card {
  padding: 24px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-lg);
  margin-bottom: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.permission-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.permission-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-md);
}

.check-icon {
  color: var(--success-color);
  font-size: 18px;
}

.permission-text {
  font-size: 14px;
  color: var(--text-primary);
}

/* 快速操作卡片 */
.quick-actions-card {
  padding: 24px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-lg);
}

.action-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
