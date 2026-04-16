import request from '../utils/request'

/**
 *  * 登录接口
 *   * @param {Object} data - 登录参数 { username: '', password: '' }
 *    * @returns {Promise} - 返回后端响应结果
 *     */
export function login(data) {

  return request({
    url: '/login',       // 因为request里已配置baseURL: '/api'，所以这里只写/login
    method: 'post',
    data: data           // 传递账号密码参数
  })
}

/**
 *  * 注册接口（可选，预留）
 *   * @param {Object} data - 注册参数 { username: '', password: '' }
 *    * @returns {Promise}
 *     */
export function register(data) {
  return request({
    url: '/register',
    method: 'post',
    data: data
  })
}
