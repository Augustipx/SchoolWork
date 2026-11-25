# 实验十七 · Vuex 访问计数

1. 创建 Vue 3 项目并完成初始化（`npm install`）。
2. 安装 Vuex 4，创建 `src/store/index.ts`，在 `src/main.ts` 中通过 `app.use(store)` 挂载。
3. store 中定义 `visitCount` 存储访问次数。
4. `src/components/CounterCom.vue` 提供按钮，点击后 `commit('increaseVisit')` 使访问次数加一，并在页面上渲染。

## 运行

```sh
npm install
npm run dev
```
