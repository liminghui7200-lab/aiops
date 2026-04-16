<template>
  <div class="grid">
    <div class="grid-item"><h3>CPU</h3><div class="value">{{ metrics.cpu }}</div></div>
    <div class="grid-item"><h3>内存</h3><div class="value green">{{ metrics.mem }}</div></div>
    <div class="grid-item"><h3>磁盘</h3><div class="value orange">{{ metrics.disk }}</div></div>
    <div class="grid-item"><h3>网络</h3><div class="value purple">{{ metrics.net }}</div></div>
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
.grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 20px; }
.grid-item { background:#fff;border-radius:16px;padding:24px;box-shadow:0 2px 12px rgba(0,0,0,0.06); }
h3 { font-size:16px;margin-bottom:12px; }
.value { font-size:24px;font-weight:600; }
.green { color:#00b42a; }
.orange { color:#ff7d00; }
.purple { color:#722ed1; }
</style>