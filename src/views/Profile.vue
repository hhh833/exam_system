<template>
  <div class="profile-page">
    <div class="profile-card">
      <h2>👤 个人中心</h2>

      <el-descriptions :column="1" border style="margin-top: 20px;">
        <el-descriptions-item label="用户名">
          {{ username || '未设置' }}
        </el-descriptions-item>
        <el-descriptions-item label="账户类型">
          普通用户
        </el-descriptions-item>
        <el-descriptions-item label="注册时间">
          2025-01-01（示例）
        </el-descriptions-item>
        <el-descriptions-item label="剩余积分">
          100 分（示例）
        </el-descriptions-item>
      </el-descriptions>

      <el-button type="primary" @click="simulateUsage" style="margin-top: 24px; width: 100%;">
        📝 模拟一次搜题记录
      </el-button>

      <div v-if="recentRecords.length > 0" class="records-section" style="margin-top: 30px;">
        <h3>🕒 最近搜题记录</h3>
        <el-timeline>
          <el-timeline-item
            v-for="(record, index) in recentRecords"
            :key="index"
            :timestamp="record.time"
            placement="top"
          >
            <el-card>
              <h4>{{ record.exam }} · {{ record.subject }}</h4>
              <p>{{ record.query }}</p>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Profile',
  data() {
    return {
      username: localStorage.getItem('username') || '',
      recentRecords: []
    }
  },
  mounted() {
    // 模拟从 localStorage 或 API 加载记录
    const mockRecords = JSON.parse(localStorage.getItem('search_records') || '[]')
    this.recentRecords = mockRecords.slice(0, 5)
  },
  methods: {
    simulateUsage() {
      const exam = Math.random() > 0.5 ? '中考' : '高考'
      const subject = ['语文', '数学', '英语'][Math.floor(Math.random() * 3)]
      const queries = [
        '求函数 f(x) = x² + 2x + 1 的最小值',
        '《岳阳楼记》作者是谁？',
        'He ___ to school every day. (goes)'
      ]
      const query = queries[Math.floor(Math.random() * queries.length)]

      const newRecord = {
        exam,
        subject,
        query,
        time: new Date().toLocaleString('zh-CN', { hour12: false })
      }

      const records = [newRecord, ...this.recentRecords].slice(0, 10)
      this.recentRecords = records
      localStorage.setItem('search_records', JSON.stringify(records))
      this.$message.success('已添加模拟记录')
    }
  }
}
</script>

<style scoped>
.profile-page {
  padding: 30px 20px;
  min-height: 100vh;
  background: linear-gradient(135deg, #f9fbfd 0%, #eef4ff 100%);
}

.profile-card {
  max-width: 700px;
  margin: 0 auto;
  background: white;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.profile-card h2 {
  text-align: center;
  color: #1989fa;
  margin-bottom: 24px;
}

.records-section h3 {
  color: #333;
  margin-bottom: 16px;
}
</style>
