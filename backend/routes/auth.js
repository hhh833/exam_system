// routes/auth.js
const express = require('express')
const bcrypt = require('bcrypt')
const User = require('../models/User')

const router = express.Router()

// 注册接口：POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body

    // 1. 校验输入
    if (!username || !password) {
      return res.status(400).json({ message: '用户名和密码不能为空' })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: '密码至少6位' })
    }

    // 2. 检查用户名是否已存在
    const existingUser = await User.findOne({ where: { username } })
    if (existingUser) {
      return res.status(400).json({ message: '用户名已存在' })
    }

    // 3. 加密密码
    const hashedPassword = await bcrypt.hash(password, 10)

    // 4. 创建用户
    await User.create({
      username,
      password: hashedPassword
    })

    // 5. 返回成功
    res.status(201).json({ message: '注册成功！' })

  } catch (err) {
    console.error('注册错误:', err)
    res.status(500).json({ message: '服务器内部错误' })
  }
})


// 登录接口：POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    // 1. 校验输入
    if (!username || !password) {
      return res.status(400).json({ message: '用户名和密码不能为空' })
    }

    // 2. 查找用户
    const user = await User.findOne({ where: { username } })
    if (!user) {
      return res.status(400).json({ message: '用户名或密码错误' })
    }

    // 3. 验证密码
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(400).json({ message: '用户名或密码错误' })
    }

    // 4. 生成 Token（简单版，不涉及 JWT 复杂配置）
    const token = 'fake-jwt-token-for-demo-' + user.id // 临时 token

    // 5. 返回成功
    res.json({
      message: '登录成功',
      data: {
        token,
        username: user.username
      }
    })

  } catch (err) {
    console.error('登录错误:', err)
    res.status(500).json({ message: '服务器内部错误' })
  }
})

module.exports = router
