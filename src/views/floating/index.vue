<template>
  <div>
    <button @click="showFloating = true">打开悬浮页面</button>

    <FloatingPage v-if="showFloating" @close="showFloating = false">
      <!-- 插槽内容是你希望显示的悬浮页面内容 -->
      <h2>悬浮页面</h2>
      <p>这里可以放图表、表单、图文介绍等任意内容。</p>
    </FloatingPage>
  </div>
</template>

<script>
import FloatingPage from './components/floatingPage.vue'

export default {
  components: {
    FloatingPage
  },
  data() {
    return {
      showFloating: false
    }
  }
}
</script>
