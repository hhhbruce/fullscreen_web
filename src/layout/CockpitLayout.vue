<!-- 驾驶舱布局 -->
<!-- 导航栏和内容显示 -->
<template>
  <div class="cockpit-layout">
    <!-- 使用自定义的驾驶舱导航栏 -->
    <cockpit-navbar />

    <!-- 主内容区域 -->
    <main class="cockpit-content">
      <router-view />
    </main>
  </div>
</template>

<script>
import CockpitNavbar from './components/CockpitNavbar.vue'

export default {
  name: 'CockpitLayout',
  components: {
    CockpitNavbar
  }
}
</script>

<style scoped>
.cockpit-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #030409;
}

.cockpit-content {
  flex: 1;
  margin-top: 60px; /* 为固定导航栏留出空间 */
  background: transparent;
  overflow: hidden;
}
</style>
