<template>
  <div id="data-view">
    <dv-full-screen-container>
      <!-- 返回主页按钮 -->
      <button class="back-home-btn" @click="$router.push('/dashboard')">返回主页</button>
      <top-header />
      <div class="main-content">
        <digital-flop />

        <div class="block-left-right-content">
          <ranking-board />

          <div class="block-top-bottom-content">
            <div class="block-top-content">
              <rose-chart />

              <water-level-chart />

              <!-- <scroll-board /> -->
              <life-expectancy-chart />
            </div>

            <div class="block-bottom-content">

              <div class="block-bottom-left-content">
                <speed />
              </div>
              <div class="block-bottom-right-content">
                <cards />
              </div>

            </div>

          </div>
        </div>
      </div>
    </dv-full-screen-container>
  </div>
</template>
<!-- 点击悬浮的实现方法：
1. UI 框架的弹窗组件（如 Element UI 的 Dialog）实现悬浮效果。
2.父组件引入子组件并通过 CSS position: absolute / fixed 实现悬浮。

 -->
<script>
import topHeader from './components/topHeader'
import digitalFlop from './components/digitalFlop'
import rankingBoard from './components/rankingBoard'
import roseChart from './components/roseChart'
import waterLevelChart from './components/waterLevelChart'
// import scrollBoard from './components/scrollBoard'
import cards from './components/cards'
import lifeExpectancyChart from './components/lifeExpectancyChart.vue'
import speed from './components/speed.vue'

export default {
  name: 'DataView',
  components: {
    topHeader,
    digitalFlop,
    rankingBoard,
    roseChart,
    waterLevelChart,
    // scrollBoard,
    cards,
    lifeExpectancyChart,
    speed
  },
  data() {
    return {}
  },
  methods: {}
}
</script>
<!-- id选择器定准全屏的基调 -->
<style scoped>
#data-view {
  width: 100%;
  height: 100%;
  background-color: #030409;
  color: #fff;

  #dv-full-screen-container {
    background-image: url('./img/bg.png');
    background-size: 100% 100%;
    box-shadow: 0 0 3px blue;
    display: flex;
    flex-direction: column;
    position: relative;
  }

  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .block-left-right-content {
    flex: 1;
    display: flex;
    margin-top: 20px;
  }

  .block-top-bottom-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-left: 20px;
  }

  .block-top-content {
    height: 55%;
    display: flex;
    flex-grow: 0;
    box-sizing: border-box;
    padding-bottom: 20px;
  }
  .block-bottom-content {
    height: 45%;
    display: flex;
    gap: 20px;
  }
  .block-bottom-left-content {
    width: 20%;
    min-width: 220px;
    display: flex;
    align-items: center;   /* 垂直居中 */
    justify-content: center; /* 水平居中 */
    background-color: rgba(6, 30, 93, 0.5);
    border-top: 2px solid rgba(1, 153, 209, .5)
  }
  .block-bottom-right-content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: stretch;
  }

}

.back-home-btn {
  position: absolute;
  top: 24px;
  right: 32px;
  z-index: 100;
  padding: 8px 18px;
  background: rgba(24, 144, 255, 0.9);
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.back-home-btn:hover {
  background: #096dd9;
}
</style>
