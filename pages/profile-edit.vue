<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
    <!-- Header -->
    <div class="bg-white shadow-lg">
      <div class="max-w-4xl mx-auto px-4 py-4">
        <div class="flex items-center gap-4">
          <button
            @click="navigateTo('/setting')"
            class="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <div>
            <h1 class="text-2xl font-bold text-amber-900">แก้ไขโปรไฟล์</h1>
            <p class="text-amber-600">อัปเดตข้อมูลส่วนตัวของคุณ</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-4xl mx-auto px-4 py-8">
      <div class="bg-white rounded-2xl shadow-lg p-8">
        <form @submit.prevent="updateProfile">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Personal Information -->
            <div class="space-y-6">
              <h3 class="text-lg font-bold text-amber-900 mb-4">ข้อมูลส่วนตัว</h3>
              
              <!-- First Name -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">ชื่อ</label>
                <input
                  v-model="formData.firstName"
                  type="text"
                  class="w-full px-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="กรอกชื่อ"
                />
              </div>

              <!-- Last Name -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">นามสกุล</label>
                <input
                  v-model="formData.lastName"
                  type="text"
                  class="w-full px-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="กรอกนามสกุล"
                />
              </div>

              <!-- Phone -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">เบอร์โทรศัพท์</label>
                <input
                  v-model="formData.phone"
                  type="tel"
                  class="w-full px-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="0XX-XXX-XXXX"
                />
              </div>

              <!-- Gender -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">เพศ</label>
                <div class="flex gap-4">
                  <label class="flex items-center">
                    <input v-model="formData.gender" type="radio" value="male" class="w-4 h-4 text-amber-600 border-amber-300 focus:ring-amber-500">
                    <span class="ml-2 text-amber-900">ชาย</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.gender" type="radio" value="female" class="w-4 h-4 text-amber-600 border-amber-300 focus:ring-amber-500">
                    <span class="ml-2 text-amber-900">หญิง</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.gender" type="radio" value="other" class="w-4 h-4 text-amber-600 border-amber-300 focus:ring-amber-500">
                    <span class="ml-2 text-amber-900">อื่นๆ</span>
                  </label>
                </div>
              </div>

              <!-- Date of Birth -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">วันเกิด</label>
                <input
                  v-model="formData.dateOfBirth"
                  type="date"
                  class="w-full px-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <!-- Professional Information -->
            <div class="space-y-6">
              <h3 class="text-lg font-bold text-amber-900 mb-4">ข้อมูลอาชีพ</h3>
              
              <!-- Occupation -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">อาชีพ</label>
                <input
                  v-model="formData.occupation"
                  type="text"
                  class="w-full px-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                  placeholder="กรอกอาชีพ"
                />
              </div>

              <!-- Address -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">ที่อยู่</label>
                <textarea
                  v-model="formData.address"
                  class="w-full px-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors resize-none"
                  placeholder="กรอกที่อยู่"
                  rows="3"
                ></textarea>
              </div>

              <!-- Interests -->
              <div>
                <label class="block text-amber-900 text-sm font-semibold mb-2">ความสนใจ (เลือกได้หลายข้อ)</label>
                <div class="grid grid-cols-2 gap-2">
                  <label class="flex items-center">
                    <input v-model="formData.interests" type="checkbox" value="technology" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                    <span class="ml-2 text-sm text-amber-900">เทคโนโลยี</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.interests" type="checkbox" value="sports" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                    <span class="ml-2 text-sm text-amber-900">กีฬา</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.interests" type="checkbox" value="music" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                    <span class="ml-2 text-sm text-amber-900">ดนตรี</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.interests" type="checkbox" value="travel" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                    <span class="ml-2 text-sm text-amber-900">ท่องเที่ยว</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.interests" type="checkbox" value="reading" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                    <span class="ml-2 text-sm text-amber-900">การอ่าน</span>
                  </label>
                  <label class="flex items-center">
                    <input v-model="formData.interests" type="checkbox" value="cooking" class="w-4 h-4 text-amber-600 border-amber-300 rounded focus:ring-amber-500">
                    <span class="ml-2 text-sm text-amber-900">การทำอาหาร</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <!-- Submit Buttons -->
          <div class="flex gap-4 mt-8 pt-6 border-t border-amber-100">
            <button
              type="submit"
              :disabled="loading"
              class="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-700 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-orange-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ loading ? 'กำลังบันทึก...' : 'บันทึกการเปลี่ยนแปลง' }}
            </button>
            <button
              type="button"
              @click="navigateTo('/setting')"
              class="px-6 py-3 border-2 border-amber-200 text-amber-700 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
            >
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ title: 'แก้ไขโปรไฟล์' })

// Form data
const formData = ref({
  firstName: '',
  lastName: '',
  phone: '',
  address: '',
  dateOfBirth: '',
  gender: '',
  occupation: '',
  interests: []
})

const loading = ref(false)

// Load user profile data
const loadUserProfile = async () => {
  try {
    const BASE_URL = 'http://localhost:3001'
    const profile = await $fetch(BASE_URL + '/api/user/profile', {
      credentials: 'include'
    })
    
    formData.value = {
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      phone: profile.phone || '',
      address: profile.address || '',
      dateOfBirth: profile.dateOfBirth || '',
      gender: profile.gender || '',
      occupation: profile.occupation || '',
      interests: profile.interests || []
    }
  } catch (error) {
    console.error('Error loading user profile:', error)
    alert('เกิดข้อผิดพลาดในการโหลดข้อมูลโปรไฟล์')
  }
}

// Update profile
const updateProfile = async () => {
  try {
    loading.value = true
    const BASE_URL = 'http://localhost:3001'
    
    await $fetch(BASE_URL + '/api/user/profile', {
      method: 'PUT',
      body: formData.value,
      credentials: 'include'
    })
    
    alert('บันทึกข้อมูลสำเร็จ!')
    navigateTo('/setting')
  } catch (error) {
    console.error('Error updating profile:', error)
    alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล')
  } finally {
    loading.value = false
  }
}

// Load data on mount
onMounted(() => {
  loadUserProfile()
})
</script>

<style scoped>
/* Custom styles if needed */
</style>
