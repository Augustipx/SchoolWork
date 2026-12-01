import { createApp } from 'vue'

import App from './App.vue'
import store from './store'

// 把 store 挂载到 Vue 实例
createApp(App).use(store).mount('#app')
