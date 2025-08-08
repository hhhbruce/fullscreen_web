// // src/utils/websocket.js
// export default class WebSocketClient {
//   constructor(url, protocols) {
//     this.url = url // WebSocket 服务器地址
//     this.protocols = protocols // 可选的子协议
//     this.ws = null // WebSocket 实例
//     this.isConnected = false // 是否已连接
//     this.reconnectInterval = 3000 // 断线重连间隔（毫秒）
//     this.heartbeatInterval = 30000 // 心跳检测间隔（毫秒）
//     this.heartbeatTimer = null // 心跳定时器
//     this.onMessageCallback = null // 收到消息时的回调
//     this.onOpenCallback = null // 连接成功时的回调
//     this.onCloseCallback = null // 断开连接时的回调
//     this.onErrorCallback = null // 连接出错时的回调
//   }

//   connect() {
//     this.ws = this.protocols
//       ? new window.WebSocket(this.url, this.protocols)
//       : new window.WebSocket(this.url)
//     this.ws.onopen = (event) => {
//       this.isConnected = true
//       this.startHeartbeat()
//       this.onOpenCallback && this.onOpenCallback(event)
//     }
//     this.ws.onmessage = (event) => {
//       this.onMessageCallback && this.onMessageCallback(event.data)
//     }
//     this.ws.onclose = (event) => {
//       this.isConnected = false
//       this.stopHeartbeat()
//       this.onCloseCallback && this.onCloseCallback(event)
//       // 自动重连
//       setTimeout(() => this.connect(), this.reconnectInterval)
//     }
//     this.ws.onerror = (event) => {
//       this.onErrorCallback && this.onErrorCallback(event)
//     }
//   }

//   send(data) {
//     if (this.isConnected) {
//       this.ws.send(data)
//     }
//   }

//   close() {
//     this.stopHeartbeat()
//     this.ws && this.ws.close()
//   }

//   onMessage(callback) {
//     this.onMessageCallback = callback
//   }

//   onOpen(callback) {
//     this.onOpenCallback = callback
//   }

//   onClose(callback) {
//     this.onCloseCallback = callback
//   }

//   onError(callback) {
//     this.onErrorCallback = callback
//   }

//   startHeartbeat() {
//     this.heartbeatTimer = setInterval(() => {
//       if (this.isConnected) {
//         this.ws.send('ping')
//       }
//     }, this.heartbeatInterval)
//   }

//   stopHeartbeat() {
//     if (this.heartbeatTimer) {
//       clearInterval(this.heartbeatTimer)
//       this.heartbeatTimer = null
//     }
//   }
// }
