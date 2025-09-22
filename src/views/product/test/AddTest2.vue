<template>
  <div class="page" :class="{ 'fly-out': isJumping }" ref="pageContainer">
    <div class="poem" aria-label="poem">
      <p class="line">白天搬砖夜写稿</p>
      <p class="line">键盘声声伴虫嚎</p>
      <p class="line">自嘲才气如清水</p>
      <p class="line">聊作打油解烦恼</p>
      <div class="author">作者：李白</div>
    </div>

    <p :class="{ animate: isAnimating }">数字：{{ id }}</p>
    <button id="cui" @click="addNumber">点我加一</button>

    <div class="link-box">
      <a href="#" @click.prevent="jumpToBaidu">跳转到百度</a>
    </div>
      <el-transfer v-model="value" :data="data" />

  </div>
</template>

<script>
export default {
  name: "xxx",
  data() {
    return {
      id: 0,
      isAnimating: false,
      isJumping: false
    };
  },
  methods: {
    addNumber() {
      this.id += 1;
      this.isAnimating = true;
      setTimeout(() => (this.isAnimating = false), 600);
    },
    jumpToBaidu() {
      this.isJumping = true;
      // 页面飞出动画时间
      setTimeout(() => {
        window.location.href = "https://www.baidu.com";
      }, 1200);
    }
  }
};
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 20px;
  text-align: center;
  transition: transform 1.2s ease-in, opacity 1.2s ease-in;
  transform-origin: center center;
}

/* 页面飞出去效果 */
.fly-out {
  transform: translate(2000px, -800px) scale(0.3) rotate(720deg);
  opacity: 0;
}

.poem {
  font-size: 20px;
  line-height: 1.8;
  font-family: "KaiTi", "STKaiti", serif;
  margin-bottom: 20px;
  position: relative;
}

.author {
  text-align: right;
  margin-top: 10px;
  font-size: 16px;
  font-style: italic;
  color: #555;
}

#cui {
  width: 400px;
  margin: 20px auto;
  padding: 20px;
  background-color: #52c41a;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-family: Arial, sans-serif;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s;
}

#cui:hover {
  transform: scale(1.05);
}

.animate {
  animation: pop 0.6s ease forwards;
  background: linear-gradient(90deg, #ff6ec4, #7873f5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@keyframes pop {
  0% {
    transform: scale(1);
  }
  30% {
    transform: scale(1.5) rotate(-10deg);
  }
  50% {
    transform: scale(1.3) rotate(10deg);
  }
  70% {
    transform: scale(1.6) rotate(-5deg);
  }
  100% {
    transform: scale(1) rotate(0deg);
  }
}

.link-box {
  margin-top: 30px;
}

.link-box a {
  display: inline-block;
  padding: 10px 20px;
  background-color: #1890ff;
  color: white;
  border-radius: 8px;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}

.link-box a:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
}
</style>
