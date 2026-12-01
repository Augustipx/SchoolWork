// Vuex 4.1 的 package.json exports 未声明类型入口，
// TypeScript 的 bundler 解析模式需要手动补一份类型声明。
declare module 'vuex' {
  export * from 'vuex/types/index.d.ts'
  export * from 'vuex/types/helpers.d.ts'
  export * from 'vuex/types/logger.d.ts'
  export * from 'vuex/types/vue.d.ts'
}
