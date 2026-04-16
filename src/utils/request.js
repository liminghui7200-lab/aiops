import axios from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.token = token
  return config
})

// 响应拦截器
service.interceptors.response.use(res => {
  if (res.data.code !== 0) {
    ElMessage.error(res.data.msg || '接口出错')
    return Promise.reject(res.data)
  }
  return res.data
})

export default service