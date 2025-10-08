<template>
    <div class="w-full max-w-md">
        <!-- Card -->
        <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <!-- Header -->
          <div class="bg-gradient-to-r from-amber-700 to-orange-800 p-8 text-center">
            <div class="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-amber-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
            <h1 class="text-3xl font-bold text-white mb-2">ยินดีต้อนรับ</h1>
            <p class="text-amber-100">เข้าสู่ระบบเพื่อดำเนินการต่อ</p>
          </div>
  
          <!-- Form -->
          <div class="p-8">
            <!-- Email Input -->
            <div class="mb-6">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                อีเมล
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <input
                  v-model="email"
                  type="email"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>
  
            <!-- Password Input -->
            <div class="mb-6">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                รหัสผ่าน
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  class="w-full pl-12 pr-12 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-600"
                >
                  <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                  <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
            </div>
  
            <!-- Remember Me & Forgot Password -->
            <div class="flex items-center justify-between mb-6">
              <label class="flex items-center cursor-pointer">
                <input
                  v-model="rememberMe"
                  type="checkbox"
                  class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500"
                />
                <span class="ml-2 text-sm text-amber-900">จดจำฉัน</span>
              </label>
              <NuxtLink to="/forgot-password" class="text-sm text-amber-700 hover:text-amber-900 font-semibold">
                ลืมรหัสผ่าน?
              </NuxtLink>
            </div>
  
            <!-- Submit Button -->
            <button
              @click="handleLogin"
              class="w-full bg-gradient-to-r from-amber-600 to-orange-700 text-white py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-orange-800 transform hover:scale-105 transition-all shadow-lg"
            >
              เข้าสู่ระบบ
            </button>
  
            <!-- Sign Up Link -->
            <p class="text-center mt-6 text-amber-900">
              ยังไม่มีบัญชี?
              <NuxtLink to="/register" class="text-amber-700 font-semibold hover:text-amber-900">
                สมัครสมาชิก
              </NuxtLink>
            </p>
          </div>
        </div>
  
        <!-- Footer -->
        <p class="text-center mt-6 text-amber-800 text-sm">
          © 2025 Your App. All rights reserved.
        </p>
      </div>
    
  </template>
  
  <script setup>
  definePageMeta({ layout: 'auth', title: 'เข้าสู่ระบบ' })
  const email = ref('')
  const password = ref('')
  const showPassword = ref(false)
  const rememberMe = ref(false)
  
  const handleLogin = async () => {
    try {
      if (!email.value || !password.value) {
        alert('กรอกอีเมลและรหัสผ่าน')
        return
      }
      const BASE_URL = 'http://localhost:3001'
      await $fetch(BASE_URL + '/api/auth/login', {
        method: 'POST',
        body: { email: email.value, password: password.value },
        credentials: 'include',
      })
      navigateTo('/home')
    } catch (error) {
      console.error('Login error:', error)
      alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง')
    }
  }
  </script>
  
  <style scoped>
  /* ใส่ custom CSS เพิ่มเติมได้ที่นี่ */
  </style>