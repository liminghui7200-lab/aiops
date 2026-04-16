<template>
  <!-- 用el-form包裹，解决密码框未在form中的提示，规范Element Plus表单结构 -->
  <div class="login-container">
    <el-form 
      ref="loginFormRef" 
      :model="loginForm" 
      class="login-form"
      size="large"
    >
      <h2 class="login-title">平台登录</h2>
      <!-- 账号输入框 -->
      <el-form-item prop="username">
        <el-input
          v-model="loginForm.username"
          placeholder="请输入账号"
          type="text"
          autofocus
          clearable
        />
      </el-form-item>
      <!-- 密码输入框 -->
      <el-form-item prop="password">
        <el-input
          v-model="loginForm.password"
          placeholder="请输入密码"
          type="password"
          clearable
        />
      </el-form-item>
      <!-- 登录按钮 -->
      <el-form-item>
        <el-button 
          type="primary" 
          class="login-btn"
          @click="handleLogin"
          :loading="loading"
        >
          登录
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
// 1. 导入必要的依赖
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { login as loginApi } from '../../api/login'
import { useRouter } from 'vue-router'

// 2. 声明响应式数据（核心：必须用reactive/ref保证v-model绑定生效）
const router = useRouter()
const loading = ref(false) // 登录按钮加载状态
const loginFormRef = ref(null) // 表单引用

// 核心：响应式表单对象，绑定账号密码
const loginForm = reactive({
  username: '', // 账号
  password: ''  // 密码
})

// 3. 登录处理函数（已对齐后端返回格式：code=0 判定成功）
const handleLogin = async () => {
  // 基础输入校验
  if (!loginForm.username) {
    ElMessage.warning('请输入账号')
    return
  }
  if (!loginForm.password) {
    ElMessage.warning('请输入密码')
    return
  }

  try {
    loading.value = true
    // 调用登录接口
    const res = await loginApi(loginForm)
    
    // 关键：和后端返回格式对齐，code=0 表示登录成功
    if (res.code === 0) {
      // 存储后端返回的token到本地
      localStorage.setItem('token', res.token)
      ElMessage.success('登录成功！即将跳转到首页')
      // 跳转到仪表盘/首页
      router.push('/dashboard')
    } else {
      // 后端返回业务错误（如密码错误）
      ElMessage.error(res.msg || '登录失败，请检查账号密码')
    }
  } catch (error) {
    // 网络异常/接口报错处理
    ElMessage.error('网络异常，请检查后端服务是否运行')
    console.error('登录接口异常：', error) // 控制台打印详情，方便排查
  } finally {
    loading.value = false // 无论成功失败，关闭加载状态
  }
}
</script>

<style scoped>
/* 页面整体样式：居中显示 */
.login-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  margin: 0;
  padding: 0;
}

/* 登录表单样式：卡片化 */
.login-form {
  width: 400px;
  padding: 30px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}

/* 登录标题样式 */
.login-title {
  margin-bottom: 25px;
  color: #303133;
  font-weight: 600;
  font-size: 20px;
}

/* 登录按钮样式：全屏宽 */
.login-btn {
  width: 100%;
  height: 45px;
  font-size: 16px;
}

/* 表单项间距调整 */
:deep(.el-form-item) {
  margin-bottom: 20px;
}

/* 输入框样式优化 */
:deep(.el-input__wrapper) {
  border-radius: 6px;
}
</style>
