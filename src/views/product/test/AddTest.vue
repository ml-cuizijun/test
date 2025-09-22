<template>
  <div class="page-container" :class="{ 'animate-page-fly': isAnimating }">
    <div 
      class="scroll-container"
      ref="container"
    >
      <div class="scroll-box" :style="{ left: boxPos + 'px' }"></div>

      <!-- 爆炸效果 -->
      <div v-if="showExplosion" class="explosion"></div>

      <a class="btn-link" href="#" @click.prevent="goJenkins">jenkins</a>
    </div>
  </div>
</template>

<script>
export default {
  name: "PageFlyJump",
  data() {
    return {
      boxPos: 0,
      boxDirection: 1,
      boxSpeed: 2,
      isAnimating: false,
      showExplosion: false
    };
  },
  mounted() {
    this.animateBox();
  },
  methods: {
    animateBox() {
      const move = () => {
        this.boxPos += this.boxSpeed * this.boxDirection;
        if (this.boxPos > window.innerWidth - 50) this.boxDirection = -1;
        if (this.boxPos < 0) this.boxDirection = 1;
        requestAnimationFrame(move);
      };
      move();
    },
    goJenkins() {
      this.isAnimating = true;

      // 飞出中间显示爆炸
      setTimeout(() => {
        this.showExplosion = true;
      }, 1000); // 爆炸时间

      // 动画结束跳转 Jenkins
      setTimeout(() => {
        window.location.href = "https://jenkins.zgame.moonton.net/";
      }, 2500); // 动画总时间
    }
  }
};
</script>

<style scoped>
/* 页面整体容器 */
.page-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* 内部业务容器 */
.scroll-container {
  position: relative;
  width: 100%;
  height: 100%;
  background-color: #f0f0f0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  transform-origin: center center;
}

.scroll-box {
  width: 50px;
  height: 50px;
  background-color: #52c41a;
  position: absolute;
  top: 50px;
  border-radius: 5px;
}

.btn-link {
  position: absolute;
  top: 10%; /* 距离顶部30%，可以根据需要调整 */
  left: 50%;
  transform: translateX(-50%);
  
  padding: 15px 40px;
  font-size: 20px;
  color: #fff;
  background-color: #1890ff;
  border-radius: 10px;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
}

.btn-link:hover {
  transform: translate(-50%, -3px); /* 保持居中 + 悬停上浮 */
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
}

.btn-link:active {
  transform: translate(-50%, 0); /* 保持居中 + 点击回落 */
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}


/* 页面慢速飞出+旋转+缩小+上下翻动 */
.animate-page-fly {
  animation: pageFly 2.5s forwards;
}

@keyframes pageFly {
  0% {
    transform: rotate(0deg) scale(1) translateY(0) rotateX(0deg);
    opacity: 1;
  }
  20% {
    transform: rotate(720deg) scale(0.8) translateY(-50px) rotateX(180deg);
  }
  40% {
    transform: rotate(1080deg) scale(0.6) translateY(-150px) rotateX(360deg);
  }
  60% {
    transform: rotate(1440deg) scale(0.4) translateY(-300px) rotateX(540deg);
  }
  80% {
    transform: rotate(1620deg) scale(0.2) translateY(-500px) rotateX(720deg);
  }
  100% {
    transform: rotate(1800deg) scale(0.1) translateY(-800px) rotateX(900deg);
    opacity: 0;
  }
}

/* 爆炸效果 */
.explosion {
  position: absolute;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, #ffec00 0%, #ff0000 70%);
  border-radius: 50%;
  animation: explode 0.5s forwards;
  z-index: 10;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

@keyframes explode {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 1;
  }
  50% {
    transform: translate(-50%, -50%) scale(2);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(3);
    opacity: 0;
  }
}
</style>
