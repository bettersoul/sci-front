<template>
  <div class="login-container" :class="{ dark: appStore.theme === 'dark' }">
    <div class="login-card">
      <!-- Logo和标题 -->
      <div class="login-header">
        <div class="logo-icon">🔬</div>
        <h1 class="login-title">科研管理系统</h1>
        <p class="login-subtitle">高校科研申报与管理平台</p>
      </div>

      <!-- 登录表单 -->
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        @submit.prevent="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            :prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
            clearable
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="userStore.loading"
            class="login-button"
            @click="handleLogin"
          >
            {{ userStore.loading ? '登录中...' : '登 录' }}
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 主题切换 -->
      <div class="theme-switch">
        <el-button
          text
          @click="appStore.toggleTheme"
        >
          <el-icon :size="16">
            <Moon v-if="appStore.theme === 'light'" />
            <Sunny v-else />
          </el-icon>
          <span class="theme-text">
            {{ appStore.theme === 'light' ? '暗色模式' : '亮色模式' }}
          </span>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, Moon, Sunny } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const userStore = useUserStore()
const appStore = useAppStore()

const loginFormRef = ref(null)

// 登录表单
const loginForm = reactive({
  username: '',
  password: ''
})

// 表单验证规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

// 登录
async function handleLogin() {
  if (!loginFormRef.value) return

  try {
    await loginFormRef.value.validate()
    await userStore.login(loginForm)
    ElMessage.success('登录成功')
    router.push('/dashboard')
  } catch (error) {
    if (error !== false) {
      ElMessage.error(error.message || '登录失败')
    }
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
  background-color: var(--bg-secondary);
  transition: var(--transition-base);
}

.login-card {
  width: 420px;
  padding: 48px 40px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  transition: var(--transition-base);
}

/* 头部 */
.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.login-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.login-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 表单 */
.login-form {
  margin-bottom: 24px;
}

.login-button {
  width: 100%;
  font-size: 16px;
  height: 44px;
  border-radius: var(--radius-md);
}

/* 主题切换 */
.theme-switch {
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
}

.theme-switch .el-button {
  color: var(--text-secondary);
}

.theme-switch .el-button:hover {
  color: var(--primary-color);
}

.theme-text {
  margin-left: 4px;
}
</style>
