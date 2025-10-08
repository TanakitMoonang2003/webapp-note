<template>
    <div>
  
      <!-- Main Content -->
      <div class="max-w-6xl mx-auto px-4 py-8 pb-24">
        <!-- Profile Section -->
        <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-20 h-20 bg-gradient-to-r from-amber-600 to-orange-700 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {{ userInitial }}
            </div>
            <div class="flex-1">
              <h2 class="text-xl font-bold text-amber-900">{{ userName }}</h2>
              <p class="text-amber-600">{{ userEmail }}</p>
            </div>
            <button
              @click="editProfile"
              class="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- User Information Section -->
        <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 class="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            ข้อมูลส่วนตัว
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Personal Info -->
            <div class="space-y-3">
              <div v-if="userProfile.phone" class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <div>
                  <p class="text-sm text-amber-600">เบอร์โทรศัพท์</p>
                  <p class="font-semibold text-amber-900">{{ userProfile.phone }}</p>
                </div>
              </div>

              <div v-if="userProfile.gender" class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                </svg>
                <div>
                  <p class="text-sm text-amber-600">เพศ</p>
                  <p class="font-semibold text-amber-900">{{ getGenderLabel(userProfile.gender) }}</p>
                </div>
              </div>

              <div v-if="userProfile.dateOfBirth" class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <div>
                  <p class="text-sm text-amber-600">วันเกิด</p>
                  <p class="font-semibold text-amber-900">{{ formatDate(userProfile.dateOfBirth) }}</p>
                </div>
              </div>
            </div>

            <!-- Professional Info -->
            <div class="space-y-3">
              <div v-if="userProfile.occupation" class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <div>
                  <p class="text-sm text-amber-600">อาชีพ</p>
                  <p class="font-semibold text-amber-900">{{ userProfile.occupation }}</p>
                </div>
              </div>

              <div v-if="userProfile.address" class="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <p class="text-sm text-amber-600">ที่อยู่</p>
                  <p class="font-semibold text-amber-900">{{ userProfile.address }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Interests -->
          <div v-if="userProfile.interests && userProfile.interests.length > 0" class="mt-4">
            <p class="text-sm text-amber-600 mb-2">ความสนใจ</p>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="interest in userProfile.interests" 
                :key="interest"
                class="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium"
              >
                {{ getInterestLabel(interest) }}
              </span>
            </div>
          </div>

          <!-- Account Info -->
          <div class="mt-4 pt-4 border-t border-amber-100">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div v-if="userProfile.createdAt">
                <p class="text-amber-600">สมัครสมาชิกเมื่อ</p>
                <p class="font-semibold text-amber-900">{{ formatDate(userProfile.createdAt) }}</p>
              </div>
              <div v-if="userProfile.lastLoginAt">
                <p class="text-amber-600">เข้าสู่ระบบล่าสุด</p>
                <p class="font-semibold text-amber-900">{{ formatDate(userProfile.lastLoginAt) }}</p>
              </div>
            </div>
          </div>
        </div>
  
        <!-- General Settings -->
        <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 class="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            การตั้งค่าทั่วไป
          </h3>
  
          <!-- Notifications -->
          <div class="flex items-center justify-between py-3 border-b border-amber-100">
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <div>
                <p class="font-semibold text-amber-900">การแจ้งเตือน</p>
                <p class="text-sm text-amber-600">เตือนบันทึกประจำวัน</p>
              </div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="settings.notifications" type="checkbox" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>
  
          <!-- Dark Mode -->
          <div class="flex items-center justify-between py-3 border-b border-amber-100">
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
              <div>
                <p class="font-semibold text-amber-900">โหมดมืด</p>
                <p class="text-sm text-amber-600">ธีมสีเข้ม</p>
              </div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="settings.darkMode" type="checkbox" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>
  
          <!-- Font Size -->
          <div class="py-3 border-b border-amber-100">
            <div class="flex items-center gap-3 mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="4 7 4 4 20 4 20 7"/>
                <line x1="9" y1="20" x2="15" y2="20"/>
                <line x1="12" y1="4" x2="12" y2="20"/>
              </svg>
              <div class="flex-1">
                <p class="font-semibold text-amber-900">ขนาดตัวอักษร</p>
                <p class="text-sm text-amber-600">{{ fontSizeLabel }}</p>
              </div>
            </div>
            <input
              v-model="settings.fontSize"
              type="range"
              min="0"
              max="2"
              class="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            >
          </div>
  
          <!-- Auto Save -->
          <div class="flex items-center justify-between py-3">
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17 21 17 13 7 13 7 21"/>
                <polyline points="7 3 7 8 15 8"/>
              </svg>
              <div>
                <p class="font-semibold text-amber-900">บันทึกอัตโนมัติ</p>
                <p class="text-sm text-amber-600">บันทึกร่างอัตโนมัติ</p>
              </div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input v-model="settings.autoSave" type="checkbox" class="sr-only peer">
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>
        </div>
  
        <!-- Privacy & Security -->
        <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 class="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            ความเป็นส่วนตัวและความปลอดภัย
          </h3>
  
          <button
            @click="changePassword"
            class="w-full flex items-center justify-between py-3 border-b border-amber-100 hover:bg-amber-50 transition-colors rounded-lg px-2"
          >
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <p class="font-semibold text-amber-900">เปลี่ยนรหัสผ่าน</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
  
          <button
            @click="exportData"
            class="w-full flex items-center justify-between py-3 hover:bg-amber-50 transition-colors rounded-lg px-2"
          >
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              <p class="font-semibold text-amber-900">ส่งออกข้อมูล</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
  
        <!-- About -->
        <div class="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 class="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            เกี่ยวกับ
          </h3>
  
          <button
            @click="showAbout"
            class="w-full flex items-center justify-between py-3 border-b border-amber-100 hover:bg-amber-50 transition-colors rounded-lg px-2"
          >
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              <p class="font-semibold text-amber-900">เงื่อนไขการใช้งาน</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
  
          <div class="py-3 px-2">
            <p class="text-sm text-amber-600">เวอร์ชัน 1.0.0</p>
          </div>
        </div>
  
        <!-- Logout Button -->
        <button
          @click="logout"
          class="w-full flex items-center justify-center gap-2 py-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-all shadow-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          ออกจากระบบ
        </button>
        <div class="mt-2">
            <NuxtLink to="/home">
  <button
    class="w-full flex items-center justify-center gap-2 py-4 
           bg-green-500 hover:bg-green-600 
           text-white rounded-xl font-semibold 
           transition-all shadow-lg"
  >
    <svg xmlns="http://www.w3.org/2000/svg" 
         class="w-5 h-5" viewBox="0 0 24 24" 
         fill="none" stroke="currentColor" 
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
    กลับหน้าหลัก
  </button>
</NuxtLink>
        </div>
       

  
      </div>
  
    </div>
  </template>
  
  <script setup>
  definePageMeta({ title: 'ตั้งค่า' })
  
  // User profile data
  const userProfile = ref({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    occupation: '',
    interests: [],
    createdAt: '',
    lastLoginAt: ''
  })
  
  const settings = ref({
    notifications: true,
    darkMode: false,
    fontSize: 1,
    autoSave: true
  })
  
  // Computed properties
  const userName = computed(() => {
    return `${userProfile.value.firstName} ${userProfile.value.lastName}`.trim() || 'ผู้ใช้'
  })
  
  const userEmail = computed(() => {
    return userProfile.value.email || 'user@example.com'
  })
  
  const userInitial = computed(() => {
    return userName.value.charAt(0).toUpperCase()
  })
  
  const fontSizeLabel = computed(() => {
    const labels = ['เล็ก', 'ปานกลาง', 'ใหญ่']
    return labels[settings.value.fontSize]
  })
  
  // Load user profile data
  const loadUserProfile = async () => {
    try {
      const BASE_URL = 'http://localhost:3001'
      const profile = await $fetch(BASE_URL + '/api/user/profile', {
        credentials: 'include'
      })
      userProfile.value = profile
    } catch (error) {
      console.error('Error loading user profile:', error)
    }
  }
  
  // Load profile on component mount
  onMounted(() => {
    loadUserProfile()
  })
  
  // Helper functions
  const getGenderLabel = (gender) => {
    const labels = {
      'male': 'ชาย',
      'female': 'หญิง',
      'other': 'อื่นๆ'
    }
    return labels[gender] || gender
  }
  
  const getInterestLabel = (interest) => {
    const labels = {
      'technology': 'เทคโนโลยี',
      'sports': 'กีฬา',
      'music': 'ดนตรี',
      'travel': 'ท่องเที่ยว',
      'reading': 'การอ่าน',
      'cooking': 'การทำอาหาร'
    }
    return labels[interest] || interest
  }
  
  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }
  
  const editProfile = () => {
    navigateTo('/profile-edit')
  }
  
  const changePassword = () => {
    alert('เปิดหน้าเปลี่ยนรหัสผ่าน')
    // navigateTo('/change-password')
  }
  
  const exportData = () => {
    if (confirm('คุณต้องการส่งออกข้อมูลทั้งหมดของคุณหรือไม่?')) {
      alert('กำลังส่งออกข้อมูล...')
      // Logic สำหรับส่งออกข้อมูล
    }
  }
  
  const showAbout = () => {
    alert('เปิดหน้าเงื่อนไขการใช้งาน')
    // navigateTo('/terms')
  }
  
  const logout = async () => {
    if (!confirm('คุณต้องการออกจากระบบหรือไม่?')) return
    try {
      const BASE_URL = 'http://localhost:3001'
      await $fetch(BASE_URL + '/api/auth/logout', { method: 'POST', credentials: 'include' })
    } catch (e) {
      console.error(e)
    }
    navigateTo('/login')
  }
  
  // Watch settings changes
  watch(settings, (newSettings) => {
    console.log('Settings updated:', newSettings)
    // บันทึกการตั้งค่าลง localStorage หรือส่งไป API
  }, { deep: true })
  </script>
  
  <style scoped>
  /* Custom styles for range slider */
  input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    width: 20px;
    height: 20px;
    background: linear-gradient(to right, #d97706, #ea580c);
    border-radius: 50%;
    cursor: pointer;
  }
  
  input[type="range"]::-moz-range-thumb {
    width: 20px;
    height: 20px;
    background: linear-gradient(to right, #d97706, #ea580c);
    border-radius: 50%;
    cursor: pointer;
    border: none;
  }
  </style>