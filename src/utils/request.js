import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

// 创建axios实例
const service = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 从localStorage获取token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    console.log('响应数据:', response.data)
    const res = response.data

    // 如果没有code字段或data字段，直接返回（兼容某些特殊接口）
    if (!res || typeof res !== 'object' || res.code === undefined) {
      console.warn('响应数据格式异常，直接返回:', res)
      return response
    }

    // 如果code不是200，判断为错误
    if (res.code !== 200) {
      console.error('请求失败:', res.code, res.message)
      ElMessage.error(res.message || '请求失败')

      // 401: 未授权, token过期
      if (res.code === 401) {
        ElMessage.error('登录已过期，请重新登录')
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        router.push('/login')
      }

      // 403: 禁止访问
      if (res.code === 403) {
        ElMessage.error('没有权限访问该资源')
      }

      return Promise.reject(new Error(res.message || '请求失败'))
    }

    console.log('请求成功:', res.data)
    return res
  },
  error => {
    console.error('请求错误:', error)
    console.error('错误详情:', error.response)
    
    if (error.response) {
      const { status, data } = error.response
      console.error(`请求失败 ${status}:`, data?.message || data)
      
      switch (status) {
        case 401:
          ElMessage.error('登录已过期，请重新登录')
          localStorage.removeItem('token')
          localStorage.removeItem('userInfo')
          router.push('/login')
          break
        case 403:
          ElMessage.error('没有权限访问该资源')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器错误')
          break
        default:
          ElMessage.error(data?.message || '请求失败')
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      ElMessage.error('服务器未响应，请检查网络连接')
    } else {
      // 请求配置出错
      ElMessage.error('请求配置错误: ' + error.message)
    }
    
    return Promise.reject(error)
  }
)

export default service
