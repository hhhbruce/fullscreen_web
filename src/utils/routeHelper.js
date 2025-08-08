/**
 * 获取可展示的路由（用于自定义导航栏）
 * @param {VueRouter} router - Vue Router 实例
 * @param {Object} options
 * @param {string} [options.module] - 指定模块名称（meta.module）
 * @param {boolean} [options.includeHidden=false] - 是否包含 hidden 路由
 * @returns {Array} - 可用于展示的路由数组
 */
export function getVisibleRoutes(router, { module, includeHidden = false } = {}) {
  const allRoutes = router.options.routes

  const filterByModule = (route) => {
    // 如果没有 module 限制，返回 true
    if (!module) return true

    // 父级匹配
    if (route.meta?.module === module) return true

    // 子级匹配
    if (route.children) {
      return route.children.some(child => child.meta?.module === module)
    }

    return false
  }

  const filterByHidden = (route) => {
    if (includeHidden) return true
    return !route.hidden
  }

  return allRoutes
    .filter(route => filterByModule(route) && filterByHidden(route))
    .map(route => {
      // 深拷贝 + 对子路由做同样处理
      const filtered = { ...route }
      if (filtered.children) {
        // 只保留指定模块的子路由
        filtered.children = filtered.children
          .filter(child => {
            // 如果父路由有指定模块，保留所有子路由
            if (route.meta?.module === module) return true
            // 否则只保留有指定模块的子路由
            return child.meta?.module === module
          })
          .filter(child => filterByHidden(child))
      }
      return filtered
    })
}
