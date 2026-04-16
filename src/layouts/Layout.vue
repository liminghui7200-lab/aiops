<template>
  <div class="layout">
    <aside class="aside">
      <el-menu
        default-active="$route.path"
        @select="handleMenu"
      >
        <el-menu-item index="/dashboard">📊 仪表盘</el-menu-item>

        <el-menu-item index="/k8s" v-if="isAdmin">
          ☸️ K8s 调试控制台
        </el-menu-item>

        <el-menu-item index="/monitor">📈 监控中心</el-menu-item>
        <el-menu-item index="/ai">🤖 AI 运维助手</el-menu-item>
      </el-menu>
    </aside>

    <main class="main">
      <header class="header">
        自动化运维平台
        <span @click="logout" class="logout">退出登录</span>
      </header>

      <div class="content">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { isAdmin } from '../utils/auth'

const router = useRouter()

const handleMenu = (path) => {
  router.push(path)
}

const logout = () => {
  localStorage.clear()
  router.push('/login')
}
</script>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
}

.aside {
  width: 240px;
  background: #fff;
  border-right: 1px solid #e5e6eb;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.header {
  height: 64px;
  background: #fff;
  border-bottom: 1px solid #e5e6eb;
  display: flex;
  align-items: center;
  padding: 0 24px;
  font-weight: 500;
}

.logout {
  margin-left: auto;
  color: #86909c;
  cursor: pointer;
}

.content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}
</style>