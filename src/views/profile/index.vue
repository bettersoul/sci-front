<template>
  <div class="profile-container">
    <div class="page-header">
      <h1 class="page-title">个人中心</h1>
      <p class="page-description">管理您的个人信息和账户设置</p>
    </div>

    <el-row :gutter="20">
      <!-- 左侧头像区域 -->
      <el-col :span="6">
        <div class="avatar-card">
          <div class="avatar-wrapper">
            <el-avatar :size="120" :src="formData.avatarUrl">
              <span v-if="!formData.avatarUrl">{{ formData.nickname?.charAt(0) || 'U' }}</span>
            </el-avatar>
            <el-button
              v-if="!editMode"
              class="upload-btn"
              circle
              size="small"
              @click="handleUploadAvatar"
            >
              <el-icon><Camera /></el-icon>
            </el-button>
          </div>
          <div class="avatar-info">
            <div class="username">{{ formData.nickname }}</div>
            <el-tag :type="formData.status === 1 ? 'success' : 'danger'" size="small">
              {{ formData.status === 1 ? '正常' : '禁用' }}
            </el-tag>
          </div>
          <div class="role-info">
            <div class="role-name">{{ formData.roleName }}</div>
            <div class="role-level">权限等级：{{ formData.roleLevel }}</div>
          </div>
        </div>
      </el-col>

      <!-- 右侧信息区域 -->
      <el-col :span="18">
        <div class="info-card">
          <div class="card-header">
            <h3 class="card-title">个人信息</h3>
            <el-button
              v-if="!editMode"
              type="primary"
              @click="startEdit"
            >
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <template v-else>
              <el-button @click="cancelEdit">取消</el-button>
              <el-button type="primary" :loading="loading" @click="saveProfile">
                保存
              </el-button>
            </template>
          </div>

          <el-form
            ref="formRef"
            :model="formData"
            :rules="formRules"
            label-width="100px"
            class="profile-form"
          >
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="用户名">
                  <el-input v-model="formData.username" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="昵称" prop="nickname">
                  <el-input v-model="formData.nickname" :disabled="!editMode" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="formData.email" :disabled="!editMode" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="手机号" prop="phone">
                  <el-input v-model="formData.phone" :disabled="!editMode" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="性别" prop="gender">
                  <el-select
                    v-model="formData.gender"
                    placeholder="请选择性别"
                    :disabled="!editMode"
                    style="width: 100%"
                  >
                    <el-option :value="0" label="未知" />
                    <el-option :value="1" label="男" />
                    <el-option :value="2" label="女" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="生日" prop="birthday">
                  <el-date-picker
                    v-model="formData.birthday"
                    type="date"
                    placeholder="请选择生日"
                    :disabled="!editMode"
                    value-format="YYYY-MM-DD"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="省份" prop="province">
                  <el-input v-model="formData.province" :disabled="!editMode" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="城市" prop="city">
                  <el-input v-model="formData.city" :disabled="!editMode" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-form-item label="详细地址" prop="address">
              <el-input v-model="formData.address" :disabled="!editMode" />
            </el-form-item>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="QQ号" prop="qq">
                  <el-input v-model="formData.qq" :disabled="!editMode" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="微信号" prop="wechat">
                  <el-input v-model="formData.wechat" :disabled="!editMode" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-form-item label="个人网站" prop="website">
              <el-input v-model="formData.website" :disabled="!editMode" />
            </el-form-item>

            <el-form-item label="个人简介" prop="bio">
              <el-input
                v-model="formData.bio"
                type="textarea"
                :rows="4"
                placeholder="最多500字"
                :disabled="!editMode"
                maxlength="500"
                show-word-limit
              />
            </el-form-item>
          </el-form>

          <!-- 统计信息 -->
          <div class="stats-section">
            <h4 class="stats-title">登录统计</h4>
            <el-row :gutter="20">
              <el-col :span="8">
                <div class="stat-item">
                  <div class="stat-label">登录次数</div>
                  <div class="stat-value">{{ formData.loginCount || 0 }}</div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="stat-item">
                  <div class="stat-label">最后登录时间</div>
                  <div class="stat-value">{{ formatDate(formData.lastLoginTime) }}</div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="stat-item">
                  <div class="stat-label">注册时间</div>
                  <div class="stat-value">{{ formatDate(formData.createTime) }}</div>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 上传头像对话框 -->
    <el-dialog
      v-model="uploadDialogVisible"
      title="上传头像"
      width="400px"
      @close="handleUploadClose"
    >
      <el-upload
        ref="uploadRef"
        :auto-upload="false"
        :show-file-list="false"
        :before-upload="beforeUpload"
        :on-change="handleFileChange"
        accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
      >
        <div class="upload-area">
          <el-icon v-if="!previewUrl" :size="48" color="#8c939d"><Plus /></el-icon>
          <img v-else :src="previewUrl" class="preview-image" />
          <div class="upload-text">点击上传或拖拽图片到此处</div>
          <div class="upload-hint">支持 JPG、PNG、GIF、WEBP 格式，不超过 5MB</div>
        </div>
      </el-upload>
      <template #footer>
        <el-button @click="handleUploadClose">取消</el-button>
        <el-button type="primary" :loading="uploading" @click="confirmUpload">
          确定上传
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Camera, Edit, Plus } from '@element-plus/icons-vue'
import { getCurrentUserInfo, getUserBasicInfo, updateUserProfile, uploadAvatar } from '@/api/user'
import { formatDate } from '@/utils/format'
import { validateEmail, validatePhone, validateURL } from '@/utils/validate'

const formRef = ref(null)
const editMode = ref(false)
const loading = ref(false)
const uploadRef = ref(null)
const uploadDialogVisible = ref(false)
const uploading = ref(false)
const previewUrl = ref('')
const selectedFile = ref(null)

// 原始数据备份
const originalData = ref({})

// 表单数据
const formData = reactive({
  id: null,
  userId: null,
  username: '',
  nickname: '',
  email: '',
  phone: '',
  avatarUrl: '',
  gender: 0,
  birthday: '',
  province: '',
  city: '',
  address: '',
  bio: '',
  website: '',
  qq: '',
  wechat: '',
  status: 1,
  roleId: null,
  roleName: '',
  roleLevel: 0,
  loginCount: 0,
  lastLoginTime: '',
  createTime: ''
})

// 表单验证规则
const formRules = {
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback()
        } else if (!validateEmail(value)) {
          callback(new Error('邮箱格式不正确'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  phone: [
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback()
        } else if (!validatePhone(value)) {
          callback(new Error('手机号格式不正确'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  website: [
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback()
        } else if (!validateURL(value)) {
          callback(new Error('个人网站格式不正确'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

// 获取用户信息
async function fetchUserInfo() {
  try {
    loading.value = true

    // 并行获取基本信息和详细信息
    const [basicRes, profileRes] = await Promise.all([
      getUserBasicInfo(),
      getCurrentUserInfo()
    ])

    // 合并数据：基本信息（email, phone）+ 详细信息（其他字段）
    Object.assign(formData, profileRes.data, {
      email: basicRes.data.email || '',
      phone: basicRes.data.phone || ''
    })

    originalData.value = JSON.parse(JSON.stringify(formData))
  } catch (error) {
    console.error('获取用户信息失败:', error)
    ElMessage.error('获取用户信息失败')
  } finally {
    loading.value = false
  }
}

// 开始编辑
function startEdit() {
  editMode.value = true
}

// 取消编辑
function cancelEdit() {
  editMode.value = false
  // 恢复原始数据
  Object.assign(formData, originalData.value)
  formRef.value?.clearValidate()
}

// 保存个人信息
async function saveProfile() {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    loading.value = true

    // 准备提交的数据，只包含 profile 接口需要的字段
    const submitData = {
      id: formData.id,
      userId: formData.userId,
      nickname: formData.nickname,
      gender: formData.gender,
      birthday: formData.birthday || null,
      province: formData.province || null,
      city: formData.city || null,
      address: formData.address || null,
      bio: formData.bio || null,
      website: formData.website || null,
      qq: formData.qq || null,
      wechat: formData.wechat || null
    }

    await updateUserProfile(submitData)
    ElMessage.success('保存成功')

    // 重新获取用户信息
    await fetchUserInfo()
    editMode.value = false
  } catch (error) {
    if (error !== false) {
      console.error('保存失败:', error)
      ElMessage.error('保存失败')
    }
  } finally {
    loading.value = false
  }
}

// 上传头像
function handleUploadAvatar() {
  uploadDialogVisible.value = true
}

// 文件选择
function handleFileChange(file) {
  previewUrl.value = URL.createObjectURL(file.raw)
  selectedFile.value = file.raw
}

// 上传前验证
function beforeUpload(file) {
  const isImage = file.type.startsWith('image/')
  const isLt5M = file.size / 1024 / 1024 < 5

  if (!isImage) {
    ElMessage.error('请上传图片文件！')
    return false
  }
  if (!isLt5M) {
    ElMessage.error('图片大小不能超过 5MB！')
    return false
  }
  return true
}

// 确认上传
async function confirmUpload() {
  if (!selectedFile.value) {
    ElMessage.warning('请选择要上传的图片')
    return
  }

  try {
    uploading.value = true
    const url = await uploadAvatar(selectedFile.value)
    formData.avatarUrl = url
    originalData.value.avatarUrl = url
    ElMessage.success('头像上传成功')
    handleUploadClose()
  } catch (error) {
    console.error('上传头像失败:', error)
    ElMessage.error('上传头像失败')
  } finally {
    uploading.value = false
  }
}

// 关闭上传对话框
function handleUploadClose() {
  uploadDialogVisible.value = false
  previewUrl.value = ''
  selectedFile.value = null
}

onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped>
.profile-container {
  padding: 20px;
}

/* 头像卡片 */
.avatar-card {
  padding: 24px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-lg);
  text-align: center;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
}

.upload-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  background-color: var(--primary-color);
  color: white;
}

.avatar-info {
  margin-bottom: 20px;
}

.username {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.role-info {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-light);
}

.role-name {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
  margin-bottom: 4px;
}

.role-level {
  font-size: 12px;
  color: var(--text-secondary);
}

/* 信息卡片 */
.info-card {
  padding: 24px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-lg);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-light);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.profile-form {
  margin-bottom: 24px;
}

/* 统计区域 */
.stats-section {
  padding: 20px;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-md);
}

.stats-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
}

.stat-item {
  padding: 16px;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius-md);
  text-align: center;
}

.stat-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.stat-value {
  font-size: 18px;
  font-weight: 600;
  color: var(--primary-color);
}

/* 上传对话框 */
.upload-area {
  width: 100%;
  height: 200px;
  border: 2px dashed var(--border-secondary);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-base);
}

.upload-area:hover {
  border-color: var(--primary-color);
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.upload-text {
  margin-top: 12px;
  font-size: 14px;
  color: var(--text-secondary);
}

.upload-hint {
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-disabled);
}
</style>
