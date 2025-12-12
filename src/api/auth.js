// src/api/auth.js
import axios from 'axios'

const API_BASE = 'http://localhost:3000/api/auth'

export const register = (username, password) => {
  return axios.post(`${API_BASE}/register`, { username, password })
}

export const login = (username, password) => {
  return axios.post(`${API_BASE}/login`, { username, password })
}
