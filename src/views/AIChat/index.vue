<template>
  <div class="ai-chat">
    <div class="chat-body">
      <div class="msg msg-ai">你好，我是 AI 运维助手，可帮你排查问题。</div>
      <div class="msg msg-user">你好，我想查看 CPU 使用率？</div>
      <!-- 循环渲染聊天记录 -->
      <div 
        v-for="(item, idx) in chatList" 
        :key="idx" 
        :class="['msg', item.role === 'user' ? 'msg-user' : 'msg-ai']"
      >
        {{ item.content }}
      </div>
    </div>
    <el-input 
      v-model="msg" 
      placeholder="输入问题..." 
      @keyup.enter="send"
    >
      <!-- 正确的append插槽写法：#append -->
      <template #append>
        <el-button @click="send">发送</el-button>
      </template>
    </el-input>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { chatAI } from '../../api/ai'

const msg = ref('')
const chatList = ref([])

const send = async () => {
  if (!msg.value) return
  // 添加用户消息
  chatList.value.push({ role: 'user', content: msg.value })
  // 调用AI接口
  const res = await chatAI({ content: msg.value })
  // 添加AI回复
  chatList.value.push({ role: 'ai', content: res.data.reply })
  // 清空输入框
  msg.value = ''
}
</script>

<style scoped>
.ai-chat {
  display: flex;
  flex-direction: column;
  height: 500px;
}

.chat-body {
  flex: 1;
  background: #F9FAFB;
  border-radius: 12px;
  padding: 20px;
  overflow-y: auto;
  margin-bottom: 16px;
}

.msg {
  margin: 12px 0;
  padding: 12px 16px;
  border-radius: 18px;
  max-width: 75%;
  line-height: 1.6;
  font-size: 14px;
}

.msg-user {
  background: #1677FF;
  color: #fff;
  margin-left: auto;
  border-bottom-right-radius: 6px;
}

.msg-ai {
  background: #fff;
  color: #333;
  margin-right: auto;
  border: 1px solid #E5E6EB;
  border-bottom-left-radius: 6px;
}
</style>
