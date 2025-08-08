<template>
  <div ref="chart" class="speed-chart"></div>
</template>

<script>
import * as echarts from 'echarts'
import { io } from 'socket.io-client'

export default {
  name: 'Speed',
  data() {
    return {
      chart: null,
      timer: null,
      socket: null, // 统一使用 socket 变量名
      speedValue: 70 // 默认初始值
    }
  },
  mounted() {
    this.initChart()
    window.addEventListener('resize', this.resizeChart)
    this.initWebSocket()
  },
  beforeDestroy() {
    // 清理图表
    if (this.chart) {
      this.chart.dispose()
    }
    // 清理定时器
    if (this.timer) {
      clearInterval(this.timer)
    }
    // 断开socket连接 自己在代码中手动调用 .disconnect() 方法，用于主动关闭连接。
    if (this.socket) {
      this.socket.disconnect()
      // 调用 .disconnect() 后，socket 实例仍然存在，但只作为一个“空壳”对象保留在内存中，没有连接、没有通信能力，处于“可重连”状态
      // console.log('Socket disconnected on component destroy')
    }
    // 移除事件监听器
    window.removeEventListener('resize', this.resizeChart)
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.chart)

      const option = {
        series: [
          {
            type: 'gauge',
            radius: '100%',
            axisLine: {
              lineStyle: {
                width: 30,
                color: [
                  [0.3, '#67e0e3'],
                  [0.7, '#37a2da'],
                  [1, '#fd666d']
                ]
              }
            },
            pointer: {
              itemStyle: {
                color: 'auto'
              }
            },
            axisTick: {
              distance: -30,
              length: 8,
              lineStyle: {
                color: '#fff',
                width: 2
              }
            },
            splitLine: { // 仪表盘上的分隔线
              distance: -30,
              length: 30,
              lineStyle: {
                color: '#fff',
                width: 4
              }
            },
            axisLabel: {
              color: 'inherit',
              distance: 35, // 标签与刻度线之间的距离
              fontSize: 20
            },
            detail: {
              valueAnimation: true,
              formatter: '{value} km/h',
              color: 'inherit',
              fontSize: 25,
              offsetCenter: [0, '75%'] // 下面速度显示的位置 第一个水平与中心的距离，第二个是垂直与中心的距离
            },
            data: [
              {
                value: this.speedValue
              }
            ]
          }
        ]
      }

      this.chart.setOption(option)
    },
    updateChart(value) {
      this.speedValue = value
      if (this.chart) {
        this.chart.setOption({
          series: [
            {
              data: [
                { value: value }
              ]
            }
          ]
        })
      }
    },
    resizeChart() {
      if (this.chart) {
        this.chart.resize()
      }
    },
    initWebSocket() {
      // 默认连接到 ws://localhost:5000/
      this.socket = io('http://localhost:5000') // 省略 /socket.io/ 等细节

      // 连接成功后，发送 start_random 消息，启动后端接口
      this.socket.on('connect', () => {
        console.log('Socket.IO connected:', this.socket.id)
        this.socket.emit('start_random')
      })

      this.socket.on('random_number', (value) => {
        this.updateChart(value)
      })
      // 当 socket 连接因 网络断开、服务器关闭、刷新页面、后端主动断开等原因被断开时，会触发这个回调函数。
      this.socket.on('disconnect', () => {
        console.log('Socket.IO disconnected')
      })
    }
  }
}
</script>

<style scoped>
.speed-chart {
  width: 100%;
  height: 260px;
  min-height: 180px;
  max-height: 100%;
}
</style>
