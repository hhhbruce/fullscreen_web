import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* Layout */
import Layout from '@/layout/DefaultLayout.vue'
import CockpitLayout from '@/layout/CockpitLayout.vue'
/**
 * Note: sub-menu only appear when route children.length >= 1
 * Detail see: https://panjiachen.github.io/vue-element-admin-site/guide/essentials/router-and-nav.html
 *
 * hidden: true                   if set true, item will not show in the sidebar(default is false)
 * alwaysShow: true               if set true, will always show the root menu
 *                                if not set alwaysShow, when item has more than one children route,
 *                                it will becomes nested mode, otherwise not show the root menu
 * redirect: noRedirect           if set noRedirect will no redirect in the breadcrumb
 * name:'router-name'             the name is used by <keep-alive> (must set!!!)
 * meta : {
    roles: ['admin','editor']    control the page roles (you can set multiple roles)
    title: 'title'               the name show in sidebar and breadcrumb (recommend set)
    icon: 'svg-name'/'el-icon-x' the icon show in the sidebar
    breadcrumb: false            if set false, the item will hidden in breadcrumb(default is true)
    activeMenu: '/example/list'  if set path, the sidebar will highlight the path you set
  }
 */
/**
Vue Router 先匹配 /，加载 Layout 组件
进入 Layout.vue，其中包含 <router-view /> —— 这是子路由的挂载点
然后继续匹配 dashboard，Vue Router 把 Dashboard 组件挂载到 Layout 的 <router-view /> 位置
*/
/**
 * constantRoutes
 * a base page that does not have permission requirements
 * all roles can be accessed
 */
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },

  {
    path: '/404',
    component: () => import('@/views/404'),
    hidden: true
  },

  {
    path: '/',
    component: Layout,
    meta: { module: 'main' },
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index'),
        meta: { title: 'Dashboard', icon: 'dashboard', module: 'main' }
      }
    ]
  },

  {
    path: '/example',
    component: Layout,
    redirect: '/example/table',
    name: 'Example',
    meta: { title: 'Example', icon: 'el-icon-s-help', module: 'main' },
    children: [
      {
        path: 'table',
        name: 'Table',
        component: () => import('@/views/table/index'),
        meta: { title: 'Table', icon: 'table', module: 'main' }
      },
      {
        path: 'tree',
        name: 'Tree',
        component: () => import('@/views/tree/index'),
        meta: { title: 'Tree', icon: 'tree', module: 'main' }
      }
    ]
  },

  {
    path: '/form',
    component: Layout,
    meta: { module: 'main' },
    children: [
      {
        path: 'index',
        name: 'Form',
        component: () => import('@/views/form/index'),
        meta: { title: 'Form', icon: 'form', module: 'main' }
      }
    ]
  },

  {
    path: '/nested',
    component: Layout,
    redirect: '/nested/menu1',
    name: 'Nested',
    meta: {
      title: 'Nested',
      icon: 'nested',
      module: 'main'
    },
    children: [
      {
        path: 'menu1',
        component: () => import('@/views/nested/menu1/index'), // Parent router-view
        name: 'Menu1',
        meta: { title: 'Menu1', module: 'main' },
        children: [
          {
            path: 'menu1-1',
            component: () => import('@/views/nested/menu1/menu1-1'),
            name: 'Menu1-1',
            meta: { title: 'Menu1-1', module: 'main' }
          },
          {
            path: 'menu1-2',
            component: () => import('@/views/nested/menu1/menu1-2'),
            name: 'Menu1-2',
            meta: { title: 'Menu1-2', module: 'main' },
            children: [
              {
                path: 'menu1-2-1',
                component: () =>
                  import('@/views/nested/menu1/menu1-2/menu1-2-1'),
                name: 'Menu1-2-1',
                meta: { title: 'Menu1-2-1', module: 'main' }
              },
              {
                path: 'menu1-2-2',
                component: () =>
                  import('@/views/nested/menu1/menu1-2/menu1-2-2'),
                name: 'Menu1-2-2',
                meta: { title: 'Menu1-2-2', module: 'main' }
              }
            ]
          },
          {
            path: 'menu1-3',
            component: () => import('@/views/nested/menu1/menu1-3'),
            name: 'Menu1-3',
            meta: { title: 'Menu1-3', module: 'main' }
          }
        ]
      },
      {
        path: 'menu2',
        component: () => import('@/views/nested/menu2/index'),
        name: 'Menu2',
        meta: { title: 'menu2', module: 'main' }
      }
    ]
  },

  {
    path: 'external-link',
    component: Layout,
    children: [
      {
        path: 'https://panjiachen.github.io/vue-element-admin-site/#/',
        meta: { title: 'External Link', icon: 'link', module: 'main' }
      }
    ]
  },
  {
    path: '/fullscreen',
    component: Layout,
    // meta: { module: 'main' },
    redirect: '/fullscreen/index',
    hidden: true,
    children: [
      {
        path: 'index',
        component: () => import('@/views/fullscreen/index'),
        name: '驾驶舱',
        meta: { title: '驾驶舱', icon: 'user', noCache: true, fullscreen: true }
      }
    ]
  },
  {
    path: '/floating',
    component: Layout,
    meta: { module: 'main' },
    redirect: '/floating/index',
    hidden: false,
    children: [
      {
        path: 'index',
        component: () => import('@/views/floating/index'),
        name: '悬浮测试',
        meta: { title: '悬浮测试', icon: 'user', noCache: true, fullscreen: false, module: 'main' }
      }
    ]
  },
  {
    path: '/cockpit',
    component: CockpitLayout,
    redirect: '/cockpit/menu1', // 添加默认重定向
    meta: { module: 'cockpit' },
    children: [
      {
        path: 'menu1',
        name: 'CockpitMenu1', // 修复重复的 name
        component: () => import('@/views/cockpit/menu1/index.vue'),
        meta: { title: '测试导航栏1', icon: 'user', noCache: true, fullscreen: true, module: 'cockpit' }
      },
      {
        path: 'menu2',
        name: 'CockpitMenu2', // 修复重复的 name
        component: () => import('@/views/cockpit/menu2/index.vue'),
        meta: { title: '测试导航栏2', icon: 'user', noCache: true, fullscreen: true, module: 'cockpit' }
      }
    ]
  },
  {
    path: '/instrument',
    component: Layout,
    meta: { module: 'main' },
    redirect: '/instrument/index',
    hidden: false,
    children: [
      {
        path: 'index',
        component: () => import('@/views/instrument/index'),
        name: '实时通信测试',
        meta: { title: '实时通信测试', icon: 'user', noCache: true, fullscreen: false, module: 'main' }
      }
    ]
  },
  // 404 page must be placed at the end !!!
  { path: '*', redirect: '/404', hidden: true }
]

const createRouter = () =>
  new Router({
    // mode: 'history', // require service support
    scrollBehavior: () => ({ y: 0 }),
    routes: constantRoutes
  })

const router = createRouter()

// Detail see: https://github.com/vuejs/vue-router/issues/1234#issuecomment-357941465
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher // reset router
}

export default router
