<script lang="ts">
import { defineComponent } from 'vue'
import { mapMutations, mapState } from 'vuex'

export default defineComponent({
  data() {
    return { name: '', author: '' }
  },
  computed: {
    // 辅助函数 mapState：把 store 中的 books 映射为计算属性
    ...mapState(['books']),
  },
  methods: {
    // 辅助函数 mapMutations：把 addBook 映射为方法
    ...mapMutations(['addBook']),
    handleAdd() {
      if (!this.name.trim()) return
      this.addBook({
        id: Date.now(),
        name: this.name.trim(),
        author: this.author.trim() || '佚名',
      })
      this.name = ''
      this.author = ''
    },
  },
})
</script>

<template>
  <div class="card">
    <h2>1. 选项式 API · 辅助函数</h2>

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
