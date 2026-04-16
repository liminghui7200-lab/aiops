import request from '../utils/request'

/**
 *  * 获取监控数据接口
 *   * @returns {Promise} - 返回后端的监控数据（节点、CPU、内存等）
 *    */
export function getMonitor() {

  return request({
    url: '/monitor',  // request已配置baseURL: '/api'，故仅需写/monitor
    method: 'get'      // 后端监控接口为GET请求
  })
}
