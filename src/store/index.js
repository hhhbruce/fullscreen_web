import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'
import app from './modules/app'
import settings from './modules/settings'
import user from './modules/user'

// 安装 Vuex 插件
Vue.use(Vuex)

// 创建 Vuex 存储实例
const store = new Vuex.Store({
  modules: {
    app, // 应用全局状态模块
    settings, // 应用设置模块
    user // 用户信息模块
  },
  getters // 全局 getters，用于获取状态
})

// 导出 store 实例供应用使用
export default store
