import request from '../utils/request'

/**
 *  * 获取K8s Pod列表接口
 *   * @returns {Promise} - 返回后端的Pod数据列表
 *    */
export function getPods() {

  return request({
    url: '/pods',    // request已配置baseURL: '/api'，故仅需写/pods
    method: 'get'    // 后端Pods接口为GET请求
  })
}
