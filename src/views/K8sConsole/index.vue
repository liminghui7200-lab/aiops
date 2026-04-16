<template>
  <div class="panel">
    <h3>☸️ K8s 调试控制台</h3>
    <el-table :data="pods" border style="width:100%;margin-top:15px">
      <el-table-column prop="name" label="Pod 名称" />
      <el-table-column prop="namespace" label="命名空间" />
      <el-table-column prop="status" label="状态" />
      <el-table-column prop="node" label="所在节点" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button type="primary" link @click="openTerminal(scope.row)">终端</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getPods } from '../../api/pods'

const pods = ref([])

// 修复语法错误：去掉多余的下划线，补全逻辑
const loadData = async () => {
  const res = await getPods()  // 原代码多了下划线：_getPods → 改为getPods
  pods.value = res.data        // 接收后端返回的Pod列表数据
}

// 新增openTerminal函数（避免点击终端按钮报错）
const openTerminal = (row) => {
  // 这里可后续对接终端接口，先保留和原逻辑一致的提示
  alert(`打开Pod终端：${row.name} (命名空间：${row.namespace})`)
}

onMounted(loadData)
</script>

<style scoped>
.panel {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}
</style>
