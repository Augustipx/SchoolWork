<script setup lang="ts">
import BookFormOptions from '@/components/BookFormOptions.vue'
import BookFormSetup from '@/components/BookFormSetup.vue'
</script>

<template>
  <main class="page">
    <h1>实验十八 · Vuex 添加书籍</h1>
    <p class="sub">两种写法共享同一个 store 中的 books</p>

    <div class="grid">
      <BookFormOptions />
      <BookFormSetup />
    </div>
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
  width: min(880px, 100%);
  margin: 0 auto;
  padding: 40px 16px 80px;
}

h1 {
  margin: 0 0 4px;
  font-size: 24px;
}

.sub {
  margin: 0 0 20px;
  color: #6b7280;
  font-size: 14px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.card {
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  background: #fff;
}

.card h2 {
  margin: 0 0 14px;
  font-size: 16px;
}

.form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.form input {
  flex: 1 1 120px;
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
}

.form button {
  padding: 8px 14px;
  border: 0;
  border-radius: 8px;
  background: #111827;
  color: #fff;
  font: inherit;
  cursor: pointer;
}

.form button:hover {
  background: #374151;
}

.books {
  margin: 0;
  padding-left: 18px;
  font-size: 14px;
}

.books li {
  padding: 2px 0;
}

.books .empty {
  margin-left: -18px;
  color: #9ca3af;
  list-style: none;
}

@media (max-width: 700px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
