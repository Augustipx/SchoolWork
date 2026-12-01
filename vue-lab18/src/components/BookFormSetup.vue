<script setup lang="ts">
import { computed, ref } from 'vue'
import { useStore } from 'vuex'

import type { Book } from '@/store'

const store = useStore()

// 不使用辅助函数：直接通过 store.state 读取
const books = computed(() => store.state.books as Book[])

const name = ref('')
const author = ref('')

function handleAdd() {
  if (!name.value.trim()) return
  store.commit('addBook', {
    id: Date.now(),
    name: name.value.trim(),
    author: author.value.trim() || '佚名',
  })
  name.value = ''
  author.value = ''
}
</script>

<template>
  <div class="card">
    <h2>2. 组合式 API · script setup</h2>

    <form class="form" @submit.prevent="handleAdd">
      <input v-model="name" placeholder="书名" />
      <input v-model="author" placeholder="作者" />
      <button type="submit">添加书籍</button>
    </form>

    <ul class="books">
      <li v-for="book in books" :key="book.id">{{ book.name }} —— {{ book.author }}</li>
      <li v-if="!books.length" class="empty">暂无书籍</li>
    </ul>
  </div>
</template>
