/**
 * 校验工具函数
 */

/**
 * 验证手机号
 */
export function validatePhone(phone) {
  const reg = /^1[3-9]\d{9}$/
  return reg.test(phone)
}

/**
 * 验证邮箱
 */
export function validateEmail(email) {
  const reg = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
  return reg.test(email)
}

/**
 * 验证URL
 */
export function validateURL(url) {
  const reg = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/
  return reg.test(url)
}

/**
 * 验证用户名（字母数字下划线，4-20位）
 */
export function validateUsername(username) {
  const reg = /^[a-zA-Z0-9_]{4,20}$/
  return reg.test(username)
}

/**
 * 验证密码（至少6位）
 */
export function validatePassword(password) {
  return password && password.length >= 6
}

/**
 * 验证QQ号
 */
export function validateQQ(qq) {
  const reg = /^[1-9]\d{4,10}$/
  return reg.test(qq)
}
