<template>
  <div class="cockpit-navbar">
    <div class="nav-container">
      <!-- 左侧 Logo 区域 -->
      <div class="nav-left">
        <div class="logo-section">
          <div class="logo-icon">
            <i class="el-icon-monitor" />
          </div>
          <div class="logo-text">
            <span class="title">驾驶舱导航栏</span>
          </div>
        </div>
      </div>

      <!-- 中间导航菜单 -->
      <div class="nav-center">
        <div class="nav-menu">
          <div
            v-for="route in cockpitRoutes"
            :key="route.path"
            class="nav-item"
            :class="{ active: isActiveRoute(route) }"
            @click="handleNavClick(route)"
          >
            <div class="nav-text">
              {{ getRouteTitle(route) }}
            </div>
            <div class="nav-indicator" />
          </div>
        </div>
      </div>

      <!-- 右侧功能区域 -->
      <div class="nav-right">
        <div class="time-display">
          <div class="current-time">{{ currentTime }}</div>
          <div class="current-date">{{ currentDate }}</div>
        </div>
        <div class="action-buttons">
          <button class="action-btn" @click="toggleFullscreen">
            <i class="el-icon-full-screen" />
          </button>
          <button class="action-btn" @click="goBack">
            <i class="el-icon-back" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getVisibleRoutes } from '@/utils/routeHelper'

export default {
  name: 'CockpitNavbar',
  data() {
    return {
      currentTime: '',
      currentDate: '',
      timeInterval: null
    }
  },
  computed: {
    cockpitRoutes() {
      const routes = getVisibleRoutes(this.$router, { module: 'cockpit' })
      console.log('Cockpit routes:', routes) // 调试信息

      // 获取子路由用于导航栏显示
      const childRoutes = routes.length > 0 && routes[0].children ? routes[0].children : []
      console.log('Child routes for navbar:', childRoutes) // 调试子路由

      return childRoutes
    }
  },
  mounted() {
    this.updateTime()
    this.timeInterval = setInterval(this.updateTime, 1000)
  },
  beforeDestroy() {
    if (this.timeInterval) {
      clearInterval(this.timeInterval)
    }
  },
  methods: {
    updateTime() {
      const now = new Date()
      this.currentTime = now.toLocaleTimeString('zh-CN', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
      this.currentDate = now.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      })
    },
    getRouteIcon(route) {
      return route.meta?.icon || 'el-icon-document'
    },
    getRouteTitle(route) {
      return route.meta?.title || route.name || '未知页面'
    },
    isActiveRoute(route) {
      // 现在直接处理子路由，检查完整路径
      return this.$route.path === `/cockpit/${route.path}`
    },
    handleNavClick(route) {
      // 现在直接处理子路由，直接跳转
      this.$router.push(`/cockpit/${route.path}`)
    },
    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen()
      } else {
        document.exitFullscreen()
      }
    },
    goBack() {
      this.$router.push('/dashboard')
    }
  }
}
</script>

<style scoped>
.cockpit-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  border-bottom: 2px solid #00d4ff;
  box-shadow: 0 4px 20px rgba(0, 212, 255, 0.3);
  z-index: 1000;
  backdrop-filter: blur(10px);
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 30px;
  max-width: 1920px;
  margin: 0 auto;
}

/* 左侧 Logo 区域 */
.nav-left {
  display: flex;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #00d4ff, #0099cc);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 10px rgba(0, 212, 255, 0.4);
}

.logo-icon i {
  font-size: 20px;
  color: #fff;
}

.logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.logo-text .title {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
}

.logo-text .subtitle {
  font-size: 10px;
  color: #00d4ff;
  letter-spacing: 1px;
}

/* 中间导航菜单 */
.nav-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-menu {
  display: flex;
  gap: 20px;
}

.nav-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  min-width: 100px;
}

.nav-item:hover {
  background: rgba(0, 212, 255, 0.1);
  transform: translateY(-2px);
}

.nav-item.active {
  background: rgba(0, 212, 255, 0.2);
  border: 1px solid rgba(0, 212, 255, 0.5);
}

.nav-text {
  font-size: 14px;
  color: #fff;
  text-align: center;
  font-weight: 500;
  text-shadow: 0 0 5px rgba(0, 212, 255, 0.3);
  white-space: nowrap;
}

.nav-indicator {
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: #00d4ff;
  transition: width 0.3s ease;
  box-shadow: 0 0 10px rgba(0, 212, 255, 0.8);
}

.nav-item.active .nav-indicator {
  width: 80%;
}

/* 右侧功能区域 */
.nav-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.time-display {
  text-align: right;
  color: #fff;
}

.current-time {
  font-size: 16px;
  font-weight: 600;
  color: #00d4ff;
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
  font-family: 'Courier New', monospace;
}

.current-date {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 2px;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.action-btn {
  width: 36px;
  height: 36px;
  background: rgba(0, 212, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 6px;
  color: #00d4ff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: rgba(0, 212, 255, 0.2);
  border-color: rgba(0, 212, 255, 0.6);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.4);
  transform: scale(1.05);
}

.action-btn i {
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .nav-container {
    padding: 0 20px;
  }

  .nav-menu {
    gap: 15px;
  }

  .nav-item {
    min-width: 90px;
    padding: 10px 16px;
  }
}

@media (max-width: 768px) {
  .cockpit-navbar {
    height: 50px;
  }

  .nav-container {
    padding: 0 15px;
  }

  .logo-text .title {
    font-size: 16px;
  }

  .nav-menu {
    gap: 10px;
  }

  .nav-item {
    min-width: 80px;
    padding: 8px 12px;
  }

  .nav-text {
    font-size: 12px;
  }

  .time-display {
    display: none;
  }
}
</style>
