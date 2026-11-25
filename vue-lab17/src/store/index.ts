import { createStore } from 'vuex'

// visitCount：记录访问次数
export default createStore({
  state: {
    visitCount: 0,
  },
  mutations: {
    increaseVisit(state) {
      state.visitCount++
    },
  },
})
