import request from '../utils/request'

/**
 *  * AI聊天接口（运维助手）
 *   * @param {Object} data - 聊天参数 { content: '用户输入的问题' }
 *    * @returns {Promise} - 返回AI的回复数据
 *     */
export function chatAI(data) {

  return request({
    url: '/ai/chat',  // request已配置baseURL: '/api'，故仅需写/ai/chat
    method: 'post',   // AI聊天接口用POST传递对话内容
    data: data        // 传递用户输入的问题内容
  })
}
