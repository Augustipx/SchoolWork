<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

// 从 store 中读取访问次数
const visitCount = computed(() => store.state.visitCount)

// 点击按钮，通过 mutation 增加访问次数
function handleClick() {
  store.commit('increaseVisit')
}
</script>

<template>
  <div class="counter">
    <p class="count">
      访问次数：<b>{{ visitCount }}</b>
    </p>
    <button @click="handleClick">模拟访问 +1</button>
  </div>
</template>

<style scoped>
.counter {
  padding: 28px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  background: #fff;
}

.count {
  margin: 0 0 16px;
  font-size: 18px;
}

.count b {
  color: #4338ca;
  font-size: 28px;
}

button {
  padding: 10px 20px;
  border: 0;
  border-radius: 8px;
  background: #111827;
  color: #fff;
  font-size: 15px;
  cursor: pointer;
}

button:hover {
  background: #374151;
}
</style>
