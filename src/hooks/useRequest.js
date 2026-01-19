import { ref } from 'vue'
import { ElMessage } from 'element-plus'

/**
 * 接口请求 hook
 * 用于处理异步请求的加载状态和错误处理
 */
export function useRequest() {
  const loading = ref(false)
  const error = ref(null)

  /**
   * 执行请求
   * @param {Function} apiFn - 接口函数
   * @param {Object} options - 配置选项
   * @param {boolean} options.showLoading - 是否显示加载提示
   * @param {boolean} options.showSuccess - 是否显示成功提示
   * @param {boolean} options.showError - 是否显示错误提示
   * @param {string} options.successMessage - 成功提示消息
   */
  async function execute(apiFn, options = {}) {
    const {
      showLoading = true,
      showSuccess = false,
      showError = true,
      successMessage = '操作成功'
    } = options

    try {
      loading.value = true
      error.value = null
      
      const res = await apiFn()
      
      if (showSuccess) {
        ElMessage.success(successMessage)
      }
      
      return Promise.resolve(res)
    } catch (err) {
      error.value = err
      
      if (showError) {
        ElMessage.error(err.message || '操作失败')
      }
      
      return Promise.reject(err)
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    error,
    execute
  }
}
