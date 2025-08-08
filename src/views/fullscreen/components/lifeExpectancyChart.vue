<template>
  <div id="life-expectancy-chart">
    <div ref="chartContainer" style="width: 100%; height: 100%;" />
    <transition name="fade-zoom">
      <floating-page v-if="showFloatingPage" :data="floatingData" @close="showFloatingPage = false" />
    </transition>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import axios from 'axios'
import floatingPage from './floatingPage.vue'

export default {
  name: 'LifeExpectancyChart',
  components: { floatingPage },
  data() {
    return {
      chart: null,
      option: null,
      updateFrequency: 2000,
      dimension: 0,
      startIndex: 10,
      countryColors: {
        Australia: '#00008b',
        Canada: '#f00',
        China: '#ffde00',
        Cuba: '#002a8f',
        Finland: '#003580',
        France: '#ed2939',
        Germany: '#000',
        Iceland: '#003897',
        India: '#f93',
        Japan: '#bc002d',
        'North Korea': '#024fa2',
        'South Korea': '#000',
        'New Zealand': '#00247d',
        Norway: '#ef2b2d',
        Poland: '#dc143c',
        Russia: '#d52b1e',
        Turkey: '#e30a17',
        'United Kingdom': '#00247d',
        'United States': '#b22234'
      },
      flags: [],
      data: [],
      years: [],
      showFloatingPage: false,
      floatingData: null
    }
  },
  mounted() {
    this.initChart()
  },
  methods: {
    async initChart() {
      // const CDN_PATH = 'https://echarts.apache.org/zh/js/vendors/'
      // const ROOT_PATH = 'https://echarts.apache.org/examples'

      try {
        const [flagsRes, dataRes] = await Promise.all([
          // axios.get(`${CDN_PATH}emoji-flags@1.3.0/data.json`),
          // axios.get(`${ROOT_PATH}data/asset/data/life-expectancy-table.json`)
          axios.get('/echarts/data.json'),
          axios.get('/echarts/life-expectancy-table.json')
        ])
        this.flags = flagsRes.data
        this.data = dataRes.data

        this.extractYears()
        const startYear = this.years[this.startIndex]
        const sourceData = this.getDataByYear(startYear)

        this.chart = echarts.init(this.$refs.chartContainer)
        this.option = {
          grid: { top: 10, bottom: 30, left: 150, right: 80 },
          // x 轴配置（数值轴）
          xAxis: {
            max: 'dataMax',
            axisLabel: {
              formatter: n => Math.round(n) + ''
            }
          },
          dataset: { source: sourceData },
          //  y 轴配置（国家名 + 国旗）
          yAxis: {
            type: 'category',
            inverse: true,
            max: 10,
            axisLabel: {
              show: true,
              fontSize: 14,
              formatter: value => value + '{flag|' + this.getFlag(value) + '}',
              rich: {
                flag: { fontSize: 25, padding: 5 }
              }
            },
            animationDuration: 300,
            animationDurationUpdate: 300
          },
          // 数据条
          series: [{
            realtimeSort: true,
            seriesLayoutBy: 'column',
            type: 'bar',
            itemStyle: {
              color: param => this.countryColors[param.value[3]] || '#5470c6'
            },
            encode: {
              x: this.dimension,
              y: 3
            },
            label: {
              show: true,
              precision: 1,
              position: 'right',
              valueAnimation: true,
              fontFamily: 'monospace'
            }
          }],
          animationDuration: 0,
          animationDurationUpdate: this.updateFrequency,
          animationEasing: 'linear',
          animationEasingUpdate: 'linear',
          // 背景年份水印
          graphic: {
            elements: [{
              type: 'text',
              right: 160,
              bottom: 60,
              style: {
                text: startYear,
                font: 'bolder 80px monospace',
                fill: 'rgba(100, 100, 100, 0.25)'
              },
              z: 100
            }]
          }
        }
        // 设置图表 + 启动播放
        this.chart.setOption(this.option)
        this.playYears()
        // 为series设置点击事件，监听是否点击
        this.chart.on('click', params => {
          if (params.componentType === 'series') {
            const countryName = params.name // y 轴分类名（如 "China"）
            const numericValue = params.value[this.dimension] // 对应数值

            //  你可以根据需求执行跳转、弹窗、过滤、路由等
            console.log('点击了:', countryName, '值:', numericValue)
            // 例：弹出提示
            // this.$message && this.$message.success(`点击了 ${countryName}：${numericValue}`)

            // 例：跳转到某个页面（如果在 Vue 应用中）
            // this.$router.push({ name: 'CountryDetail', params: { name: countryName } })
            this.floatingData = { countryName, numericValue, fullData: params.value }
            this.showFloatingPage = true
          }
        })
      } catch (err) {
        console.error('加载数据失败:', err)
      }
    },
    extractYears() {
      for (let i = 0; i < this.data.length; ++i) {
        if (
          this.years.length === 0 ||
          this.years[this.years.length - 1] !== this.data[i][4]
        ) {
          this.years.push(this.data[i][4])
        }
      }
    },
    getDataByYear(year) {
      return this.data.slice(1).filter(d => d[4] === year)
    },
    getFlag(countryName) {
      if (!countryName) return ''
      return (this.flags.find(item => item.name === countryName) || {}).emoji || ''
    },
    playYears() {
      for (let i = this.startIndex; i < this.years.length - 1; ++i) {
        setTimeout(() => {
          this.updateYear(this.years[i + 1])
        }, (i - this.startIndex) * this.updateFrequency)
      }
    },
    updateYear(year) {
      const source = this.getDataByYear(year)
      this.option.series[0].data = source
      this.option.graphic.elements[0].style.text = year
      this.chart.setOption(this.option)
    }
  }
}
</script>

<style scoped>
#life-expectancy-chart {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: stretch;
  overflow: hidden;
  margin-left: 10px;
}

#life-expectancy-chart>div[ref="chartContainer"] {
  width: 100% !important;
  height: 100% !important;
  min-height: 300px;
}

/* 过渡动画：淡入 + 缩放 */
.fade-zoom-enter-active,
.fade-zoom-leave-active {
  transition: all 0.3s ease;
}

.fade-zoom-enter-from,
.fade-zoom-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
