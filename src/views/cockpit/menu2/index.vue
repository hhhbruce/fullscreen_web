<template>
  <div class="hello-wrapper">
    <div class="card">
      <h1>Hello, World 👋</h1>
      <p>This is a stylish Vue 2 component!</p>
      <button @click="changeMessage">🎨 Change Message</button>
      <p v-if="newMessage" class="new-msg">{{ newMessage }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      newMessage: ''
    }
  },
  methods: {
    // changeMessage() {
    //   this.newMessage = "Vue 2 is still awesome in 2025!";
    // }
  }
}
</script>

<style scoped>
.hello-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f2f2f2;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.card {
  background: white;
  padding: 40px 60px;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
}

h1 {
  color: #42b983;
  font-size: 2.5rem;
  margin-bottom: 10px;
}

p {
  font-size: 1.2rem;
  color: #666;
}

button {
  margin-top: 20px;
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s ease;
}

button:hover {
  background: #2c8b6c;
}

.new-msg {
  margin-top: 20px;
  font-weight: bold;
  color: #35495e;
}
</style>
