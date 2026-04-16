<template>
  <div class="grid">
    <div class="grid-item">
      <h3>集群节点</h3>
      <div class="value">{{ metrics.nodes }}</div>
    </div>
    <div class="grid-item">
      <h3>Pod 运行中</h3>
      <div class="value green">{{ metrics.running }}</div>
    </div>
    <div class="grid-item">
      <h3>异常 Pod</h3>
      <div class="value red">{{ metrics.error }}</div>
    </div>
    <div class="grid-item">
      <h3>CPU 使用率</h3>
      <div class="value orange">{{ metrics.cpu }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getMonitor } from '../../api/monitor'

const metrics = ref({})

const loadData = async () => {
  const res = await getMonitor()
  metrics.value = res.data
}

onMounted(loadData)
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.grid-item {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}

h3 {
  font-size: 16px;
  color: #1d2129;
  margin-bottom: 12px;
}

.value {
  font-size: 26px;
  font-weight: 600;
  color: #1677ff;
}

.green { color: #00b42a; }
.red { color: #f53f3f; }
.orange { color: #ff7d00; }
</style>