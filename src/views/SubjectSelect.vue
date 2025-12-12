<template>
  <div class="subject-fullpage">
    <!-- 顶部导航 -->
    <el-page-header @back="$router.go(-1)" :content="pageTitle" style="padding: 16px 24px; background: white; box-shadow: 0 1px 4px rgba(0,0,0,0.1);" />

    <!-- 学科卡片 -->
    <div class="subjects-container">
      <div
        v-for="sub in subjects"
        :key="sub.value"
        class="subject-card"
        @click="goToSearch(sub.value)"
      >
        <div class="icon">{{ sub.icon }}</div>
        <h3>{{ sub.label }}</h3>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SubjectSelect',
  data() {
    return {
      exam: this.$route.query.exam || 'zhongkao',
      subjects: [
        { label: '语文', value: 'chinese', icon: '📖' },
        { label: '数学', value: 'math', icon: '🧮' },
        { label: '英语', value: 'english', icon: '🌍' }
      ]
    }
  },
  computed: {
    pageTitle() {
      return this.exam === 'zhongkao' ? '📚 中考 · 选择学科' : '📖 高考 · 选择学科'
    }
  },
  methods: {
    goToSearch(subject) {
      // 跳转到搜题页，携带 exam 和 subject
      this.$router.push({
        path: '/search',
        query: {
          exam: this.exam,
          subject: subject
        }
      })
    }
  }
}
</script>

<style scoped>
.subject-fullpage {
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(135deg, #f9fbfd 0%, #eef4ff 100%);
  overflow-x: hidden;
}

.subjects-container {
  padding: 40px 20px;
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
}

.subject-card {
  width: 180px;
  height: 140px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.subject-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.subject-card .icon {
  font-size: 32px;
  margin-bottom: 10px;
}

.subject-card h3 {
  font-size: 18px;
  color: #333;
}

@media (max-width: 600px) {
  .subject-card {
    width: 150px;
    height: 120px;
  }
}
</style>
