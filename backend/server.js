// server.js（更新版）
const express = require('express')
const cors = require('cors')
const sequelize = require('./config/db')
const User = require('./models/User')
const authRoutes = require('./routes/auth') // 👈 新增

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

// 使用认证路由（注意路径前缀）
app.use('/api/auth', authRoutes) // 👈 所有 auth 路由以 /api/auth 开头

app.get('/', (req, res) => {
  res.send('✅ 后端服务已启动！数据库就绪。')
})

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 后端运行在 http://localhost:${PORT}`)
    console.log(`💾 数据库文件: ${__dirname}/database.sqlite`)
  })
}).catch(err => {
  console.error('❌ 数据库连接失败:', err)
})
