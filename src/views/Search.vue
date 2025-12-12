<template>
  <div class="search-fullpage">
    <!-- 顶部导航 -->
    <el-page-header @back="goBack" :content="`${examLabel} · ${subjectLabel} 题目解析`" style="padding: 16px 24px; background: white; box-shadow: 0 1px 4px rgba(0,0,0,0.1);" />

    <!-- 主内容区 -->
    <div class="search-container">
      <div class="search-card">
        <h2>{{ examLabel }} · {{ subjectLabel }} 题目解析</h2>

        <!-- 文字输入 -->
        <el-input
          v-model="textQuery"
          type="textarea"
          :rows="4"
          :placeholder="`请输入${subjectLabel}题目内容（例如：古诗默写 / 函数求导 / 完形填空）`"
          style="width: 100%; margin: 20px 0;"
        />

        <div class="divider">或</div>

        <!-- 图片上传 -->
        <el-upload
          action=""
          :auto-upload="false"
          :show-file-list="false"
          :on-change="handleImageUpload"
        >
          <el-button type="info" icon="Upload">📷 上传题目图片</el-button>
        </el-upload>

        <p v-if="previewImage" class="image-preview">
          <img :src="previewImage" alt="预览" style="max-width: 100%; max-height: 200px; margin-top: 10px; border-radius: 6px;" />
        </p>

        <el-button type="primary" @click="submitQuery" style="margin-top: 20px; width: 100%;">
          🔍 提交查询
        </el-button>
      </div>

      <!-- 结果展示 -->
      <div v-if="result" class="result-card">
        <h3>🔍 查询结果</h3>
        <p><strong>答案：</strong>{{ result.answer }}</p>
        <p><strong>解析：</strong>{{ result.analysis }}</p>

        <el-alert
          v-if="!hasFullAccess"
          title="完整解析需解锁"
          type="warning"
          description="当前为演示模式，真实系统中可付费查看详细步骤"
          show-icon
          style="margin-top: 15px;"
        />

        <el-button v-if="!hasFullAccess" type="danger" @click="simulatePay" style="margin-top: 15px; width: 100%;">
          💰 解锁完整解析（模拟支付）
        </el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Search',
  data() {
    return {
      exam: 'zhongkao',       // 默认中考
      subject: 'math',        // 默认数学
      textQuery: '',
      previewImage: '',
      result: null,
      hasFullAccess: false
    }
  },
  computed: {
    examLabel() {
      return this.exam === 'zhongkao' ? '中考' : '高考'
    },
    subjectLabel() {
      const map = {
        chinese: '语文',
        math: '数学',
        english: '英语'
      }
      return map[this.subject] || '未知学科'
    }
  },
  mounted() {
    // 从 URL 查询参数读取 exam 和 subject
    this.exam = this.$route.query.exam || 'zhongkao'
    this.subject = this.$route.query.subject || 'math'
  },
  methods: {
    goBack() {
      this.$router.go(-1)
    },
    handleImageUpload(file) {
      const reader = new FileReader()
      reader.onload = e => {
        this.previewImage = e.target.result
        this.textQuery = '' // 清空文字
      }
      reader.readAsDataURL(file.raw)
    },
    submitQuery() {
      if (!this.textQuery.trim() && !this.previewImage) {
        this.$message.warning('请输入题目或上传图片！')
        return
      }

      // 模拟返回结果（可根据学科定制）
      let answer = '答案：见解析'
      let analysis = '简略解析：此处为模拟内容。'

      if (this.subject === 'math') {
        answer = '(1, 2)'
        analysis = '通过配方法或公式法求解...'
      } else if (this.subject === 'chinese') {
        answer = '《静夜思》作者：李白'
        analysis = '本题考查古诗文背诵与文学常识...'
      } else if (this.subject === 'english') {
        answer = 'C'
        analysis = '根据上下文语境及固定搭配...'
      }

      this.result = {
        answer,
        analysis: analysis + '（完整解析包含更多步骤、考点分析、易错提醒等...）'
      }
      this.hasFullAccess = false
      this.$message.success('查询成功！')
    },
    simulatePay() {
      this.hasFullAccess = true
      let fullAnalysis = ''

      if (this.subject === 'math') {
        fullAnalysis = '完整解析：\n1. 将函数化为顶点式 y = (x - h)² + k\n2. 本题 y = x² - 2x + 3 = (x - 1)² + 2\n3. 所以顶点坐标为 (1, 2)\n4. 易错点：注意一次项系数符号'
      } else if (this.subject === 'chinese') {
        fullAnalysis = '完整解析：\n1. 题干出自唐代诗人李白的《静夜思》\n2. 全诗：床前明月光，疑是地上霜...\n3. 考点：作者、朝代、诗歌情感\n4. 延伸：李白被称为“诗仙”'
      } else if (this.subject === 'english') {
        fullAnalysis = '完整解析：\n1. 原文：He ______ to school every day.\n2. 选项 A. go  B. going  C. goes  D. gone\n3. 主语 He 为第三人称单数，一般现在时动词加 -s\n4. 正确答案：C. goes'
      }

      this.result.analysis = fullAnalysis
      this.$message.success('🎉 演示支付成功！已解锁完整解析')
    }
  }
}
</script>

<style scoped>
/* 全屏布局 */
.search-fullpage {
  width: 100vw;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4edf9 100%);
  overflow-x: hidden;
}

/* 内容容器 */
.search-container {
  padding: 30px 20px;
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

/* 卡片样式 */
.search-card,
.result-card {
  background: white;
  padding: 28px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.divider {
  text-align: center;
  margin: 20px 0;
  color: #999;
  font-weight: 500;
}

/* 响应式优化 */
@media (max-width: 600px) {
  .search-card,
  .result-card {
    padding: 20px;
  }
  h2 {
    font-size: 22px;
  }
}
</style>
