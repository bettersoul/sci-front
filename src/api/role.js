import request from '@/utils/request'

/**
 * 根据ID查询角色
 */
export function getRoleById(id) {
  return request({
    url: `/role/${id}`,
    method: 'get'
  })
}

/**
 * 创建角色
 */
export function addRole(data) {
  return request({
    url: '/role/add',
    method: 'post',
    data
  })
}

/**
 * 更新角色
 */
export function updateRole(data) {
  return request({
    url: '/role/update',
    method: 'put',
    data
  })
}

/**
 * 删除角色
 */
export function deleteRole(id) {
  return request({
    url: `/role/delete/${id}`,
    method: 'delete'
  })
}

/**
 * 查询所有角色
 */
export function getRoleList() {
  return request({
    url: '/role/list',
    method: 'get'
  })
}

/**
 * 根据状态查询角色
 */
export function getRolesByStatus(status) {
  return request({
    url: `/role/status/${status}`,
    method: 'get'
  })
}
