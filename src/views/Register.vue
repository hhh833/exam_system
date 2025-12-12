<!--注册-->

<template>
  <div class="auth-container">
    <el-card class="auth-card">
      <h2 style="text-align: center; margin-bottom: 20px;">用户注册</h2>
      <el-form :model="form" label-width="80px">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="form.confirm" type="password" placeholder="请再次输入密码" />
        </el-form-item>
        <el-button type="primary" @click="handleRegister" style="width: 100%;">注册</el-button>
      </el-form>
      <div style="text-align: center; margin-top: 15px;">
        已有账号？<router-link to="/login">立即登录</router-link>
      </div>
    </el-card>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'Register',
  data() {
    return {
      form: { username: '', password: '', confirm: '' }
    }
  },
  methods: {
    async handleRegister() {
      if (!this.form.username || !this.form.password) {
        this.$message.error('请输入完整信息！')
        return
      }
      if (this.form.password !== this.form.confirm) {
        this.$message.error('两次密码不一致！')
        return
      }

      try {
        // 调用后端注册接口
        await axios.post('http://localhost:3000/api/auth/register', {
          username: this.form.username,
          password: this.form.password
        })

        this.$message.success('注册成功！请登录')
        this.$router.push('/login')
      } catch (error) {
        // 显示后端返回的错误信息
        const message = error.response?.data?.message || '注册失败，请稍后重试'
        this.$message.error(message)
        console.error('注册错误:', error)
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
