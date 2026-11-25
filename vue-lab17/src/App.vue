<script setup lang="ts">
import CounterCom from './components/CounterCom.vue'
</script>

<template>
  <main class="page">
    <h1>实验十七 · Vuex 访问计数</h1>
    <p class="sub">store 中的 visitCount</p>
    <CounterCom />
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f5f6f8;
  color: #1f2937;
  font-family: 'Segoe UI', 'Microsoft YaHei', sans-serif;
}

.page {
  width: min(480px, 100%);
  margin: 0 auto;
  padding: 80px 16px;
  text-align: center;
}

h1 {
  margin: 0 0 6px;
  font-size: 24px;
}

.sub {
  margin: 0 0 24px;
  color: #6b7280;
  font-size: 14px;
}
</style>
