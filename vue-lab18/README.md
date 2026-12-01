# 实验十八 · Vuex 添加书籍

1. **选项式 API + 辅助函数**：`src/components/BookFormOptions.vue` 使用 `mapState` 映射 `books`、`mapMutations` 映射 `addBook`。
2. **组合式 API + setup 语法糖**：`src/components/BookFormSetup.vue` 使用 `useStore()` 直接读取 `store.state.books`、`store.commit('addBook')`，不使用辅助函数。

两个组件共享 `src/store/index.ts` 中的书籍数据。

## 运行

```sh
npm install
npm run dev
```
