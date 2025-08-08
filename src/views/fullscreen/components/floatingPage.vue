<template>
  <div class="floating-page">
    <button class="close-btn" @click="$emit('close')">关闭</button>
    <div class="content">
      <h3>国家：{{ data.countryName }}</h3>
      <p>数值：{{ data.numericValue }}</p>
      <pre v-if="data.fullData">完整数据：{{ data.fullData }}</pre>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FloatingPage',
  props: {
    data: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.floating-page {
  position: fixed;
  top: 50%;
  left: 50%;
  /* 把该元素的左上角定位在页面宽高的 50%*/
  transform: translate(-50%, -50%);
  /*把元素本身向左和向上移动一半宽度和高度，实现真正的水平垂直居中。*/
  background: #fff;
  color: #222;
  border-radius: 8px;
  /*圆角边框*/
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.18);
  padding: 32px 40px 24px 40px;
  z-index: 9999;
  min-width: 320px;
  min-height: 180px;

  /* 新增：固定大小 */
  width: 600px;
  height: 400px;
}

.close-btn {
  position: absolute;
  top: 12px;
  right: 16px;
  background: #f5222d;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 4px 12px;
  cursor: pointer;
  font-size: 14px;
}

.content {
  margin-top: 24px;
}

pre {
  background: #f5f5f5;
  color: #333;
  padding: 8px;
  border-radius: 4px;
  margin-top: 12px;
  font-size: 13px;
}
</style>
