<template>
  <div class="page" :class="{ 'fly-away': isFlying }">
    <!-- 打油诗 -->
    <div class="poem">
      <p>白天搬砖夜写稿</p>
      <p>键盘声声伴虫嚎</p>
      <p>自嘲才气如清水</p>
      <p>聊作打油解烦恼</p>
      <div class="author">—— 崔自军</div>
    </div>



    <!-- 飞出去按钮 -->
    <button @click="flyAway">点我把烦恼甩出去</button>
  </div>
</template>

<script>
export default {
  name: "PageFlyJump",
  data() {
    return {
      isFlying: false
    };
  },
  methods: {
    flyAway() {
      this.isFlying = true;

      // 动画结束后跳转
      setTimeout(() => {
        alert("飞出去啦！可以改成 window.location.href 跳转");
        // window.location.href = "https://jenkins.zgame.moonton.net/";
      }, 2000); // 动画时间 2 秒
    }
  }
};
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: 20px;
  transition: transform 2s ease-in-out, opacity 2s ease-in-out;
}

/* 打油诗样式 */
.poem {
  position: relative;
  display: inline-block;
  width: 340px;
  padding: 12px 20px 32px 20px;
  text-align: left;
  font-family: "KaiTi", "STKaiti", serif;
  font-size: 22px;
  line-height: 1.8;
  margin-bottom: 30px;
}

.poem .author {
  position: absolute;
  right: 14px;
  bottom: 6px;
  font-size: 18px;
  font-style: italic;
  opacity: 0.9;
}

/* 中间动态内容 */
.content {
  margin-bottom: 20px;
}

input {
  padding: 5px 10px;
  font-size: 16px;
}

/* 飞出去动画 */
.fly-away {
  transform: rotate(720deg) scale(0.1) translateY(-800px);
  opacity: 0;
}

/* 按钮样式 */
button {
  padding: 10px 30px;
  font-size: 18px;
  cursor: pointer;
  background-color: #1890ff;
  color: #fff;
  border: none;
  border-radius: 8px;
  transition: transform 0.2s, box-shadow 0.2s;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
}

button:active {
  transform: translateY(0);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
