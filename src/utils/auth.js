/**
 * 权限工具函数
 */

/**
 * 从localStorage获取token
 */
export function getToken() {
  return localStorage.getItem('token')
}

/**
 * 保存token到localStorage
 */
export function setToken(token) {
  return localStorage.setItem('token', token)
}

/**
 * 从localStorage移除token
 */
export function removeToken() {
  return localStorage.removeItem('token')
}

/**
 * 获取当前用户信息
 */
export function getUserInfo() {
  const userInfo = localStorage.getItem('userInfo')
  return userInfo ? JSON.parse(userInfo) : null
}

/**
 * 保存用户信息到localStorage
 */
export function setUserInfo(userInfo) {
  return localStorage.setItem('userInfo', JSON.stringify(userInfo))
}

/**
 * 移除用户信息
 */
export function removeUserInfo() {
  return localStorage.removeItem('userInfo')
}

/**
 * 获取当前用户的角色等级
 */
export function getRoleLevel() {
  const userInfo = getUserInfo()
  return userInfo ? userInfo.roleLevel : 0
}

/**
 * 判断是否有权限（基于角色等级）
 * @param {number} threshold - 需要的权限等级阈值
 * @returns {boolean} 是否有权限
 */
export function hasPermission(threshold) {
  const currentLevel = getRoleLevel()
  return currentLevel >= threshold
}

/**
 * 清空登录信息
 */
export function clearAuth() {
  removeToken()
  removeUserInfo()
}
