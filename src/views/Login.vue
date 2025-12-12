<!--登录-->

<template>
  <div class="auth-container">
    <el-card class="auth-card">
      <h2 style="text-align: center; margin-bottom: 20px;">用户登录</h2>
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
      </el-form>
      <div style="text-align: center; margin-top: 15px;">
        还没有账号？<router-link to="/register">立即注册</router-link>
      </div>
    </el-card>
  </div>
</template>


<script>
import axios from 'axios'

export default {
  name: 'Login',
  data() {
    return {
      form: { username: '', password: '' }
    }
  },
  methods: {
    async handleLogin() {
      if (!this.form.username || !this.form.password) {
        this.$message.error('请输入完整信息！')
        return
      }

      try {
        // 调用后端登录接口
        const response = await axios.post('http://localhost:3000/api/auth/login', {
          username: this.form.username,
          password: this.form.password
        })

        // 保存 token 和用户名到 localStorage
        localStorage.setItem('user_token', response.data.data.token)
        localStorage.setItem('username', response.data.data.username)

        this.$message.success('登录成功！')
        this.$router.push('/')
      } catch (error) {
        // 处理错误（如密码错误、用户不存在等）
        const message = error.response?.data?.message || '登录失败，请检查用户名或密码'
        this.$message.error(message)
        console.error('登录错误:', error)
      }
    }
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f7fa;
}
.auth-card {
  width: 400px;
}
</style>
