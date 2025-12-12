<!-- src/views/Home.vue -->
<template>
  <div class="home-fullpage">
    <!-- 首页顶部导航 -->
    <div class="top-nav">
      <!-- 左侧 Logo -->
      <div class="logo-section" @click="$router.push('/')">
        <span class="logo-icon">📚</span>
        <span class="logo-text">搜题系统</span>
      </div>

      <!-- 右侧导航按钮（动态切换） -->
      <div class="right-nav">
        <template v-if="isLoggedIn">
          <span class="username">你好，{{ username }}</span>
          <el-button type="text" @click="$router.push('/profile')">个人中心</el-button>
          <el-button type="text" @click="handleLogout">退出</el-button>
        </template>
        <template v-else>
          <el-button type="text" @click="$router.push('/register')">注册</el-button>
          <el-button type="text" @click="$router.push('/login')">登录</el-button>
        </template>
      </div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <h1 class="title">🎓 中考 / 高考 搜题系统</h1>
      <p class="subtitle">拍照或输入题目，快速获取答案与解析</p>

      <div class="exam-cards">
        <div class="exam-card zhongkao" @click="goToSubjectSelect('zhongkao')">
          <div class="icon">📚</div>
          <h3>中考专区</h3>
          <p>初中全科题目解析</p>
        </div>
        <div class="exam-card gaokao" @click="goToSubjectSelect('gaokao')">
          <div class="icon">📖</div>
          <h3>高考专区</h3>
          <p>高中全科题目解析</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      // 用于触发 computed 重新执行
      userStateVersion: 0
    }
  },
  computed: {
    isLoggedIn() {
      this.userStateVersion
      return !!localStorage.getItem('user_token')
    },
    username() {
      this.userStateVersion
      return localStorage.getItem('username') || '用户'
    }
  },
  methods: {
    goToSubjectSelect(examType) {
      if (!this.isLoggedIn) {
        this.$message.warning('请先登录以使用搜题功能！')
        this.$router.push('/login')
        return
      }
      this.$router.push(`/select-subject?exam=${examType}`)
    },
    handleLogout() {
      localStorage.removeItem('user_token')
      localStorage.removeItem('username')
      this.userStateVersion++
      this.$message.success('已退出登录')
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.home-fullpage {
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(135deg, #f9fbfd 0%, #eef4ff 100%);
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

.top-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.logo-icon {
  font-size: 24px;
  color: #1989fa;
}

.logo-text {
  font-size: 18px;
  color: #333;
  font-weight: bold;
}

.right-nav {
  display: flex;
  gap: 16px;
  align-items: center;
}

.username {
  color: #333;
  font-size: 14px;
  margin-right: 8px;
}

/* 主内容区样式不变 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 20px;
}

.title {
  font-size: 36px;
  color: #1989fa;
  margin-bottom: 16px;
}

.subtitle {
  font-size: 18px;
  color: #666;
  margin-bottom: 40px;
}

.exam-cards {
  display: flex;
  gap: 40px;
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.exam-card {
  width: 240px;
  height: 160px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 20px;
  text-align: center;
}

.exam-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.exam-card.zhongkao {
  border-top: 4px solid #409eff;
}

.exam-card.gaokao {
  border-top: 4px solid #67c23a;
}

.exam-card .icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.exam-card h3 {
  margin: 8px 0 6px;
  font-size: 20px;
  color: #333;
}

.exam-card p {
  font-size: 14px;
  color: #888;
}

@media (max-width: 600px) {
  .exam-cards {
    gap: 20px;
  }
  .exam-card {
    width: 180px;
    height: 140px;
  }
}
</style>
