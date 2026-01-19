import request from '@/utils/request'
import { getRoleList as fetchRoleList } from './role'

/**
 * 用户登录
 */
export function login(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data
  })
}

/**
 * 获取当前用户信息
 */
export function getCurrentUserInfo() {
  return request({
    url: '/user/profile/current',
    method: 'get'
  })
}

/**
 * 获取当前用户基本信息（包含邮箱、手机号等）
 */
export function getUserBasicInfo() {
  return request({
    url: '/user/info',
    method: 'get'
  })
}

/**
 * 查询用户列表
 */
export function getUserList() {
  return request({
    url: '/user/list',
    method: 'get'
  })
}

/**
 * 新增用户
 */
export function addUser(data) {
  return request({
    url: '/user/add',
    method: 'post',
    data
  })
}

/**
 * 更新用户
 */
export function updateUser(data) {
  return request({
    url: '/user/update',
    method: 'put',
    data
  })
}

/**
 * 删除用户
 */
export function deleteUser(id) {
  return request({
    url: `/user/delete/${id}`,
    method: 'delete'
  })
}

/**
 * 获取指定用户详细信息
 */
export function getUserProfile(userId) {
  return request({
    url: `/user/profile/${userId}`,
    method: 'get'
  })
}

/**
 * 创建用户详细信息
 */
export function createUserProfile(data) {
  return request({
    url: '/user/profile/create',
    method: 'post',
    data
  })
}

/**
 * 更新用户详细信息
 */
export function updateUserProfile(data) {
  return request({
    url: '/user/profile/update',
    method: 'put',
    data
  })
}

/**
 * 上传头像
 */
export function uploadAvatar(file) {
  const formData = new FormData()
  formData.append('file', file)
  
  return request({
    url: '/user/profile/avatar/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

/**
 * 根据角色查询用户列表
 */
export function getUsersByRole(roleId) {
  return request({
    url: `/user/profile/role/${roleId}`,
    method: 'get'
  })
}

/**
 * 获取所有用户详细信息
 */
export function getAllUserProfiles() {
  return request({
    url: '/user/profile/list',
    method: 'get'
  })
}

/**
 * 获取角色列表（用于新增/编辑用户时选择角色）
 * 从 role.js 导入
 */
export const getRoleList = fetchRoleList
