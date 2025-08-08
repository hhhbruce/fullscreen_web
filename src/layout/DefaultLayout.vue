<template>
  <div :class="classObj" class="app-wrapper">
    <!-- 移动端侧边栏背景（仅非全屏页面显示） -->
    <div v-if="!isFullscreen && device === 'mobile' && sidebar.opened" class="drawer-bg" @click="handleClickOutside" />

    <!-- 侧边栏（仅非全屏页面显示） -->
    <sidebar v-if="!isFullscreen" class="sidebar-container" />

    <div class="main-container">
      <!-- 顶部导航栏（仅非全屏页面显示） -->
      <div v-if="!isFullscreen" :class="{ 'fixed-header': fixedHeader }">
        <navbar />
      </div>
      <!-- 主内容区（始终显示，全屏页面时占满整个屏幕） -->
      <app-main :class="isFullscreen ? 'fullscreen-main' : ''" />
    </div>
  </div>
</template>
<!-- 在layout文件夹下，vue会自动引入index.vue文件，
 当你 import 一个目录时，默认会去加载该目录下的 index 文件（优先 index.vue、index.js 等） -->
<script>
import { Navbar, Sidebar, AppMain } from './components'
import ResizeMixin from './mixin/ResizeHandler'

export default {
  name: 'Layout',
  components: {
    Navbar,
    Sidebar,
    AppMain
  },
  mixins: [ResizeMixin],
  computed: {
    sidebar() {
      return this.$store.state.app.sidebar
    },
    device() {
      return this.$store.state.app.device
    },
    fixedHeader() {
      return this.$store.state.settings.fixedHeader
    },
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile'
      }
    },
    isFullscreen() {
      return this.$route.meta && this.$route.meta.fullscreen
    }
  },
  methods: {
    handleClickOutside() {
      this.$store.dispatch('app/closeSideBar', { withoutAnimation: false })
    }
  }
}
</script>

<style lang="scss" scoped>
@import "~@/styles/mixin.scss";
@import "~@/styles/variables.scss";

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px)
}

.mobile .fixed-header {
  width: 100%;
}

.fullscreen-main {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 10;
  background: transparent;
}
</style>
