import router from './router'
import store from './store'
import { Message } from 'element-ui'
import NProgress from 'nprogress' // progress bar
import 'nprogress/nprogress.css' // progress bar style
import { getToken } from '@/utils/auth' // get token from cookie
import getPageTitle from '@/utils/get-page-title'

NProgress.configure({ showSpinner: false }) //  配置进度条（隐藏旋转图标）

// 白名单路由
const whiteList = ['/login'] // 不需要进行权限验证的路由
// 全局前置守卫
router.beforeEach(async(to, from, next) => {
  // start progress bar
  NProgress.start()

  // set page title
  document.title = getPageTitle(to.meta.title)

  // determine whether the user has logged in
  const hasToken = getToken()

  if (hasToken) {
    // 根据path判断要跳转的地址
    if (to.path === '/login') {
      // 如果已登录，重定向到首页
      next({ path: '/' })
      NProgress.done()
    } else {
      // 获取用户信息
      const hasGetUserInfo = store.getters.name
      if (hasGetUserInfo) {
        next()// 已有信息直接放行
      } else {
        try {
          // get user info
          await store.dispatch('user/getInfo')
          next()
        } catch (error) {
          // 获取失败 ──→ 清除 token，重定向到登录页
          await store.dispatch('user/resetToken')
          Message.error(error || 'Has Error')
          next(`/login?redirect=${to.path}`)
          NProgress.done()
        }
      }
    }
  } else {
    /* has no token*/

    if (whiteList.indexOf(to.path) !== -1) {
      // 目标路由在白名单中 ──→ 放行
      next()
    } else {
      // 目标路由不在白名单中 ──→ 重定向到登录页
      next(`/login?redirect=${to.path}`)
      NProgress.done()
    }
  }
})
// 全局后置守卫
router.afterEach(() => {
  // 结束进度条
  NProgress.done()
})
