import { ref, computed, onMounted } from 'vue'
import { useRequest } from './useRequest'

/**
 * 表格通用 hook
 * 处理分页、搜索、排序等功能
 * @param {Function} apiFn - 获取列表数据的接口函数
 */
export function useTable(apiFn) {
  const { loading, error, execute } = useRequest()

  // 表格数据
  const tableData = ref([])
  const total = ref(0)

  // 分页参数
  const currentPage = ref(1)
  const pageSize = ref(10)
  const pageSizes = [10, 20, 50, 100]

  // 搜索参数
  const searchParams = ref({})

  // 排序参数
  const sortField = ref('')
  const sortOrder = ref('')

  /**
   * 获取表格数据
   */
  async function fetchData() {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value,
      ...searchParams.value
    }

    if (sortField.value) {
      params.sortField = sortField.value
      params.sortOrder = sortOrder.value
    }

    const res = await execute(apiFn(params), { showLoading: false, showError: false })
    
    if (res && res.data) {
      tableData.value = res.data
      total.value = res.total || res.data.length
    }
  }

  /**
   * 搜索
   */
  function handleSearch(params) {
    searchParams.value = { ...params }
    currentPage.value = 1
    fetchData()
  }

  /**
   * 重置搜索
   */
  function handleReset() {
    searchParams.value = {}
    currentPage.value = 1
    fetchData()
  }

  /**
   * 改变页码
   */
  function handlePageChange(page) {
    currentPage.value = page
    fetchData()
  }

  /**
   * 改变每页数量
   */
  function handleSizeChange(size) {
    pageSize.value = size
    currentPage.value = 1
    fetchData()
  }

  /**
   * 排序
   */
  function handleSort({ prop, order }) {
    sortField.value = prop
    sortOrder.value = order
    fetchData()
  }

  /**
   * 刷新数据
   */
  function refresh() {
    fetchData()
  }

  onMounted(() => {
    fetchData()
  })

  return {
    // 数据
    tableData,
    total,
    currentPage,
    pageSize,
    pageSizes,
    loading,
    error,
    // 方法
    fetchData,
    handleSearch,
    handleReset,
    handlePageChange,
    handleSizeChange,
    handleSort,
    refresh
  }
}
