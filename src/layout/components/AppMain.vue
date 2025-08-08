<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <!-- router-view 是路由出口，用来渲染当前路由对应的页面组件 -->
      <router-view :key="key" />
    </transition>
  </section>
</template>
<!-- 显示软件主要内容 -->
<script>
export default {
  name: 'AppMain',
  computed: {
    key() {
      return this.$route.path
    }
  }
}
</script>

<style scoped>
.app-main {
  /*50 = navbar  */
  min-height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow: hidden;
}
.fixed-header+.app-main {
  padding-top: 50px;
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}
</style>
