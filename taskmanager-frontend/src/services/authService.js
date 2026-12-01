
import axios from 'axios'

const API_URL = 'http://localhost:8080/api/auth'

// Register a new user
export function registerUser(userData) {
  return axios.post(`${API_URL}/register`, userData)
}

// Verify email using OTP
export function verifyOtp(otpData) {
  return axios.post(`${API_URL}/verify-otp`, otpData)
}

// Login user
export function loginUser(loginData) {
  return axios.post(`${API_URL}/login`, loginData)
}
