<template>
    <div class="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
      <div class="w-full max-w-md">
        <!-- Card -->
        <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <!-- Header -->
          <div class="bg-gradient-to-r from-amber-700 to-orange-800 p-8 text-center">
            <div class="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-amber-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="19" y1="8" x2="19" y2="14"/>
                <line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
            </div>
            <h1 class="text-3xl font-bold text-white mb-2">สร้างบัญชีใหม่</h1>
            <p class="text-amber-100">กรอกข้อมูลเพื่อเริ่มต้นใช้งาน</p>
          </div>
  
          <!-- Form -->
          <div class="p-8">
            <!-- First Name Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                ชื่อ
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <input
                  v-model="firstName"
                  type="text"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="กรอกชื่อ"
                />
              </div>
            </div>

            <!-- Last Name Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                นามสกุล
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <input
                  v-model="lastName"
                  type="text"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="กรอกนามสกุล"
                />
              </div>
            </div>
  
            <!-- Email Input -->
            <div class="mb-5">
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
  
            <!-- Phone Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                เบอร์โทรศัพท์
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <input
                  v-model="phone"
                  type="tel"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="0XX-XXX-XXXX"
                />
              </div>
            </div>

            <!-- Address Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                ที่อยู่
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-3 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <textarea
                  v-model="address"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors resize-none"
                  placeholder="กรอกที่อยู่"
                  rows="2"
                ></textarea>
              </div>
            </div>

            <!-- Date of Birth Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                วันเกิด
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <input
                  v-model="dateOfBirth"
                  type="date"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <!-- Gender Selection -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                เพศ
              </label>
              <div class="flex gap-4">
                <label class="flex items-center">
                  <input v-model="gender" type="radio" value="male" class="w-4 h-4 text-amber-600 border-amber-300 focus:ring-amber-500">
                  <span class="ml-2 text-amber-900">ชาย</span>
                </label>
                <label class="flex items-center">
                  <input v-model="gender" type="radio" value="female" class="w-4 h-4 text-amber-600 border-amber-300 focus:ring-amber-500">
                  <span class="ml-2 text-amber-900">หญิง</span>
                </label>
                <label class="flex items-center">
                  <input v-model="gender" type="radio" value="other" class="w-4 h-4 text-amber-600 border-amber-300 focus:ring-amber-500">
                  <span class="ml-2 text-amber-900">อื่นๆ</span>
                </label>
              </div>
            </div>

            <!-- Occupation Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                อาชีพ
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <input
                  v-model="occupation"
                  type="text"
                  class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="กรอกอาชีพ"
                />
              </div>
            </div>

            <!-- Interests Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                ความสนใจ (เลือกได้หลายข้อ)
              </label>
              <div class="grid grid-cols-2 gap-2">
                <label class="flex items-center">
                  <input v-model="interests" type="checkbox" value="technology" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                  <span class="ml-2 text-sm text-amber-900">เทคโนโลยี</span>
                </label>
                <label class="flex items-center">
                  <input v-model="interests" type="checkbox" value="sports" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                  <span class="ml-2 text-sm text-amber-900">กีฬา</span>
                </label>
                <label class="flex items-center">
                  <input v-model="interests" type="checkbox" value="music" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                  <span class="ml-2 text-sm text-amber-900">ดนตรี</span>
                </label>
                <label class="flex items-center">
                  <input v-model="interests" type="checkbox" value="travel" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                  <span class="ml-2 text-sm text-amber-900">ท่องเที่ยว</span>
                </label>
                <label class="flex items-center">
                  <input v-model="interests" type="checkbox" value="reading" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                  <span class="ml-2 text-sm text-amber-900">การอ่าน</span>
                </label>
                <label class="flex items-center">
                  <input v-model="interests" type="checkbox" value="cooking" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                  <span class="ml-2 text-sm text-amber-900">การทำอาหาร</span>
                </label>
              </div>
            </div>
  
            <!-- Password Input -->
            <div class="mb-5">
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
  
            <!-- Confirm Password Input -->
            <div class="mb-5">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                ยืนยันรหัสผ่าน
              </label>
              <div class="relative">
                <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  v-model="confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  class="w-full pl-12 pr-12 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  @click="showConfirmPassword = !showConfirmPassword"
                  class="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-600"
                >
                  <svg v-if="showConfirmPassword" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
  
            <!-- Terms & Conditions -->
            <div class="mb-6">
              <label class="flex items-start cursor-pointer">
                <input
                  v-model="acceptTerms"
                  type="checkbox"
                  class="w-4 h-4 mt-1 text-amber-600 border-amber-300 rounded focus:ring-amber-500"
                />
                <span class="ml-2 text-sm text-amber-900">
                  ฉันยอมรับ
                  <button type="button" class="text-amber-700 hover:text-amber-900 font-semibold">
                    ข้อกำหนดและเงื่อนไข
                  </button>
                  และ
                  <button type="button" class="text-amber-700 hover:text-amber-900 font-semibold">
                    นโยบายความเป็นส่วนตัว
                  </button>
                </span>
              </label>
            </div>
  
            <!-- Submit Button -->
            <button
              @click="handleRegister"
              :disabled="!acceptTerms"
              :class="[
                'w-full py-3 rounded-lg font-semibold transition-all shadow-lg',
                acceptTerms
                  ? 'bg-gradient-to-r from-amber-600 to-orange-700 text-white hover:from-amber-700 hover:to-orange-800 transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              ]"
            >
              สมัครสมาชิก
            </button>
  
            <!-- Login Link -->
            <p class="text-center mt-6 text-amber-900">
              มีบัญชีอยู่แล้ว?
              <NuxtLink to="/login" class="text-amber-700 font-semibold hover:text-amber-900">
                เข้าสู่ระบบ
              </NuxtLink>
            </p>
          </div>
        </div>
  
        <!-- Footer -->
        <p class="text-center mt-6 text-amber-800 text-sm">
          © 2025 Your App. All rights reserved.
        </p>
      </div>
    </div>
  </template>
  
  <script setup>
  const firstName = ref('')
  const lastName = ref('')
  const email = ref('')
  const phone = ref('')
  const address = ref('')
  const dateOfBirth = ref('')
  const gender = ref('')
  const occupation = ref('')
  const interests = ref([])
  const password = ref('')
  const confirmPassword = ref('')
  const showPassword = ref(false)
  const showConfirmPassword = ref(false)
  const acceptTerms = ref(false)
  
  const handleRegister = async () => {
    // ตรวจสอบข้อมูล
    if (!firstName.value || !lastName.value || !email.value || !password.value || !confirmPassword.value) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วน')
      return
    }
  
    if (password.value !== confirmPassword.value) {
      alert('รหัสผ่านไม่ตรงกัน')
      return
    }
  
    if (password.value.length < 6) {
      alert('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร')
      return
    }
  
    if (!acceptTerms.value) {
      alert('กรุณายอมรับข้อกำหนดและเงื่อนไข')
      return
    }
  
    try {
      console.log('Register attempt:', {
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        phone: phone.value,
        address: address.value,
        dateOfBirth: dateOfBirth.value,
        gender: gender.value,
        occupation: occupation.value,
        interests: interests.value,
        password: password.value
      })
      
      // เรียก Backend Next.js (ปรับ BASE_URL ถ้าแตกต่าง)
      const BASE_URL = 'http://localhost:3001'
      await $fetch(BASE_URL + '/api/auth/register', {
        method: 'POST',
        body: {
          email: email.value,
          password: password.value,
          firstName: firstName.value,
          lastName: lastName.value,
          phone: phone.value,
          address: address.value,
          dateOfBirth: dateOfBirth.value,
          gender: gender.value,
          occupation: occupation.value,
          interests: interests.value
        },
        credentials: 'include'
      })
      
      window.alert('สมัครสมาชิกสำเร็จ!')
      navigateTo('/login')
    } catch (error) {
      console.error('Register error:', error)
      window.alert('เกิดข้อผิดพลาดในการสมัครสมาชิก')
    }
  }
  </script>
  
  <style scoped>
  /* ใส่ custom CSS เพิ่มเติมได้ที่นี่ */
  </style>