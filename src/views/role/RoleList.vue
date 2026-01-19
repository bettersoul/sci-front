<template>
  <div class="role-list-container">
    <div class="page-header">
      <h1 class="page-title">角色管理</h1>
      <p class="page-description">管理系统中的所有角色及权限</p>
    </div>

    <!-- 操作栏 -->
    <div class="action-bar">
      <div class="action-bar-left">
        <Permission level="100">
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            新增角色
          </el-button>
        </Permission>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-container">
      <el-table
        v-loading="loading"
        :data="roleList"
        stripe
        border
        style="width: 100%"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="roleName" label="角色名称" width="150" />
        <el-table-column prop="roleCode" label="角色编码" width="180" />
        <el-table-column prop="level" label="权限等级" width="100" sortable />
        <el-table-column prop="description" label="角色描述" min-width="200" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <Permission level="100">
              <el-button link type="primary" @click="handleEdit(row)">
                编辑
              </el-button>
            </Permission>
            <Permission level="100">
              <el-button
                link
                type="danger"
                :disabled="row.level === 100"
                @click="handleDelete(row)"
              >
                删除
              </el-button>
            </Permission>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新增/编辑角色弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogMode === 'add' ? '新增角色' : '编辑角色'"
      width="600px"
      @close="handleDialogClose"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-width="100px"
        class="role-form"
      >
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="formData.roleName" placeholder="请输入角色名称" />
        </el-form-item>

        <el-form-item label="角色编码" prop="roleCode">
          <el-input
            v-model="formData.roleCode"
            placeholder="请输入角色编码"
            :disabled="dialogMode === 'edit' && formData.level === 100"
          />
          <div class="form-tip">
            英文大写，如：SUPER_ADMIN、ADMIN 等
          </div>
        </el-form-item>

        <el-form-item label="权限等级" prop="level">
          <el-input-number
            v-model="formData.level"
            :min="1"
            :max="100"
            :disabled="dialogMode === 'edit' && formData.level === 100"
            style="width: 100%"
          />
          <div class="form-tip">
            数字越大权限越高，超级管理员为 100
          </div>
        </el-form-item>

        <el-form-item label="角色描述" prop="description">
          <el-input
            v-model="formData.description"
            type="textarea"
            :rows="4"
            placeholder="请输入角色描述"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="formData.status">
            <el-radio :value="1">启用</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="handleDialogClose">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { getRoleList, addRole, updateRole, deleteRole } from '@/api/role'
import { useRequest } from '@/hooks/useRequest'
import Permission from '@/components/common/Permission.vue'

const { loading, execute } = useRequest()
const roleList = ref([])
const formRef = ref(null)
const dialogVisible = ref(false)
const dialogMode = ref('add') // 'add' | 'edit'
const submitting = ref(false)

// 表单数据
const formData = reactive({
  id: null,
  roleName: '',
  roleCode: '',
  level: 1,
  description: '',
  status: 1
})

// 表单验证规则
const formRules = {
  roleName: [
    { required: true, message: '请输入角色名称', trigger: 'blur' }
  ],
  roleCode: [
    { required: true, message: '请输入角色编码', trigger: 'blur' },
    {
      pattern: /^[A-Z_]+$/,
      message: '角色编码只能包含大写字母和下划线',
      trigger: 'blur'
    }
  ],
  level: [
    { required: true, message: '请输入权限等级', trigger: 'blur' },
    { type: 'number', message: '权限等级必须为数字', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入角色描述', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 获取角色列表
async function fetchRoleList() {
  try {
    const res = await execute(getRoleList, { showLoading: false })
    roleList.value = res.data || []
  } catch (error) {
    console.error('获取角色列表失败:', error)
  }
}

// 新增角色
function handleAdd() {
  dialogMode.value = 'add'
  resetForm()
  dialogVisible.value = true
}

// 编辑角色
function handleEdit(row) {
  dialogMode.value = 'edit'
  Object.assign(formData, {
    id: row.id,
    roleName: row.roleName,
    roleCode: row.roleCode,
    level: row.level,
    description: row.description,
    status: row.status
  })
  dialogVisible.value = true
}

// 提交表单
async function handleSubmit() {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    submitting.value = true

    if (dialogMode.value === 'add') {
      await execute(() => addRole(formData), {
        showSuccess: true,
        successMessage: '新增成功'
      })
    } else {
      await execute(() => updateRole(formData), {
        showSuccess: true,
        successMessage: '修改成功'
      })
    }

    dialogVisible.value = false
    fetchRoleList()
  } catch (error) {
    if (error !== false) {
      console.error('提交失败:', error)
    }
  } finally {
    submitting.value = false
  }
}

// 删除角色
async function handleDelete(row) {
  try {
    await ElMessageBox.confirm(
      `确定要删除角色"${row.roleName}"吗？`,
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    await execute(() => deleteRole(row.id), {
      showSuccess: true,
      successMessage: '删除成功'
    })

    fetchRoleList()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除角色失败:', error)
    }
  }
}

// 关闭对话框
function handleDialogClose() {
  dialogVisible.value = false
  resetForm()
  formRef.value?.clearValidate()
}

// 重置表单
function resetForm() {
  Object.assign(formData, {
    id: null,
    roleName: '',
    roleCode: '',
    level: 1,
    description: '',
    status: 1
  })
}

onMounted(() => {
  fetchRoleList()
})
</script>

<style scoped>
.role-list-container {
  padding: 20px;
}

.role-form {
  max-height: 500px;
  overflow-y: auto;
}

.form-tip {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}
</style>
