import { createStore } from 'vuex'

export interface Book {
  id: number
  name: string
  author: string
}

export default createStore({
  state: {
    books: [] as Book[],
  },
  mutations: {
    // 添加一本书
    addBook(state, book: Book) {
      state.books.push(book)
    },
  },
})
