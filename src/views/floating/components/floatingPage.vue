<template>
  <div class="floating-page-mask" @click.self="close">
    <div class="floating-page-content">
      <button class="close-btn" @click="close">×</button>
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FloatingPage',
  methods: {
    close() {
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
.floating-page-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.4);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}
.floating-page-content {
  width: 70%;
  max-height: 90%;
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  overflow-y: auto;
  box-shadow: 0 0 20px rgba(0,0,0,0.2);
  position: relative;
}
.close-btn {
  position: absolute;
  top: 12px;
  right: 16px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
}
</style>
