<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
    <!-- Header -->
    <div class="bg-white shadow-lg">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-gradient-to-r from-amber-600 to-orange-700 rounded-full flex items-center justify-center text-white text-xl font-bold">
              A
            </div>
            <div>
              <h1 class="text-2xl font-bold text-amber-900">ระบบจัดการผู้ใช้</h1>
              <p class="text-amber-600">Back Office - จัดการข้อมูลผู้ลงทะเบียน</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <button
              @click="refreshData"
              class="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
                <path d="M21 3v5h-5"/>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
                <path d="M3 21v-5h5"/>
              </svg>
              รีเฟรช
            </button>
            <button
              @click="logout"
              class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              ออกจากระบบ
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-amber-600 text-sm font-medium">ผู้ใช้ทั้งหมด</p>
              <p class="text-3xl font-bold text-amber-900">{{ stats.totalUsers }}</p>
            </div>
            <div class="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-green-600 text-sm font-medium">ผู้ใช้ที่ใช้งาน</p>
              <p class="text-3xl font-bold text-green-900">{{ stats.activeUsers }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-blue-600 text-sm font-medium">สมัครใหม่วันนี้</p>
              <p class="text-3xl font-bold text-blue-900">{{ stats.newToday }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="19" y1="8" x2="19" y2="14"/>
                <line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-lg p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-purple-600 text-sm font-medium">ผู้ใช้ที่ไม่ใช้งาน</p>
              <p class="text-3xl font-bold text-purple-900">{{ stats.inactiveUsers }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-purple-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6L6 18"/>
                <path d="M6 6l12 12"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters and Search -->
      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="ค้นหาผู้ใช้..."
              class="w-full px-4 py-2 bg-white text-amber-900 border border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div class="flex gap-2">
            <select
              v-model="statusFilter"
              class="px-4 py-2 bg-white text-amber-900 border border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
            >
              <option value="">ทุกสถานะ</option>
              <option value="active">ใช้งาน</option>
              <option value="inactive">ไม่ใช้งาน</option>
            </select>
            <select
              v-model="genderFilter"
              class="px-4 py-2 bg-white text-amber-900 border border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
            >
              <option value="">ทุกเพศ</option>
              <option value="male">ชาย</option>
              <option value="female">หญิง</option>
              <option value="other">อื่นๆ</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Users Table -->
      <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="px-6 py-4 border-b border-amber-100">
          <h3 class="text-lg font-bold text-amber-900">รายชื่อผู้ใช้</h3>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-amber-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">ผู้ใช้</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">ข้อมูลติดต่อ</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">อาชีพ</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">ความสนใจ</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">สถานะ</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">วันที่สมัคร</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-amber-600 uppercase tracking-wider">การจัดการ</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-amber-100">
              <tr v-for="user in filteredUsers" :key="user._id" class="hover:bg-amber-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-gradient-to-r from-amber-600 to-orange-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {{ getUserInitial(user) }}
                    </div>
                    <div class="ml-4">
                      <div class="text-sm font-medium text-amber-900">{{ getUserName(user) }}</div>
                      <div class="text-sm text-amber-600">{{ user.email }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-amber-900">
                    <div v-if="user.phone">{{ user.phone }}</div>
                    <div v-if="user.address" class="text-xs text-amber-600 truncate max-w-32">{{ user.address }}</div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="text-sm text-amber-900">{{ user.occupation || '-' }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="interest in user.interests?.slice(0, 2)"
                      :key="interest"
                      class="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs"
                    >
                      {{ getInterestLabel(interest) }}
                    </span>
                    <span v-if="user.interests?.length > 2" class="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                      +{{ user.interests.length - 2 }}
                    </span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    :class="[
                      'px-2 py-1 rounded-full text-xs font-medium',
                      user.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    ]"
                  >
                    {{ user.isActive ? 'ใช้งาน' : 'ไม่ใช้งาน' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-amber-600">
                  {{ formatDate(user.createdAt) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    @click="viewUserDetails(user)"
                    class="text-amber-600 hover:text-amber-900 mr-3"
                  >
                    ดูรายละเอียด
                  </button>
                  <button
                    @click="toggleUserStatus(user)"
                    :class="[
                      'mr-3',
                      user.isActive
                        ? 'text-red-600 hover:text-red-900'
                        : 'text-green-600 hover:text-green-900'
                    ]"
                  >
                    {{ user.isActive ? 'ปิดใช้งาน' : 'เปิดใช้งาน' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- User Details Modal -->
    <div v-if="selectedUser" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="px-6 py-4 border-b border-amber-100 flex items-center justify-between">
          <h3 class="text-lg font-bold text-amber-900">รายละเอียดผู้ใช้</h3>
          <button
            @click="selectedUser = null"
            class="text-amber-600 hover:text-amber-900"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-semibold text-amber-900 mb-3">ข้อมูลส่วนตัว</h4>
              <div class="space-y-2">
                <div><span class="text-amber-600">ชื่อ:</span> {{ getUserName(selectedUser) }}</div>
                <div><span class="text-amber-600">อีเมล:</span> {{ selectedUser.email }}</div>
                <div v-if="selectedUser.phone"><span class="text-amber-600">โทรศัพท์:</span> {{ selectedUser.phone }}</div>
                <div v-if="selectedUser.gender"><span class="text-amber-600">เพศ:</span> {{ getGenderLabel(selectedUser.gender) }}</div>
                <div v-if="selectedUser.dateOfBirth"><span class="text-amber-600">วันเกิด:</span> {{ formatDate(selectedUser.dateOfBirth) }}</div>
              </div>
            </div>
            
            <div>
              <h4 class="font-semibold text-amber-900 mb-3">ข้อมูลเพิ่มเติม</h4>
              <div class="space-y-2">
                <div v-if="selectedUser.occupation"><span class="text-amber-600">อาชีพ:</span> {{ selectedUser.occupation }}</div>
                <div v-if="selectedUser.address"><span class="text-amber-600">ที่อยู่:</span> {{ selectedUser.address }}</div>
                <div><span class="text-amber-600">สถานะ:</span> 
                  <span :class="selectedUser.isActive ? 'text-green-600' : 'text-red-600'">
                    {{ selectedUser.isActive ? 'ใช้งาน' : 'ไม่ใช้งาน' }}
                  </span>
                </div>
                <div><span class="text-amber-600">สมัครเมื่อ:</span> {{ formatDate(selectedUser.createdAt) }}</div>
                <div v-if="selectedUser.lastLoginAt"><span class="text-amber-600">เข้าสู่ระบบล่าสุด:</span> {{ formatDate(selectedUser.lastLoginAt) }}</div>
              </div>
            </div>
          </div>
          
          <div v-if="selectedUser.interests && selectedUser.interests.length > 0" class="mt-6">
            <h4 class="font-semibold text-amber-900 mb-3">ความสนใจ</h4>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="interest in selectedUser.interests"
                :key="interest"
                class="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm"
              >
                {{ getInterestLabel(interest) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({ title: 'ระบบจัดการผู้ใช้' })

// Reactive data
const users = ref([])
const selectedUser = ref(null)
const searchQuery = ref('')
const statusFilter = ref('')
const genderFilter = ref('')
const loading = ref(false)

// Stats
const stats = computed(() => {
  const total = users.value.length
  const active = users.value.filter(user => user.isActive).length
  const inactive = total - active
  const today = new Date().toDateString()
  const newToday = users.value.filter(user => 
    new Date(user.createdAt).toDateString() === today
  ).length
  
  return {
    totalUsers: total,
    activeUsers: active,
    inactiveUsers: inactive,
    newToday: newToday
  }
})

// Filtered users
const filteredUsers = computed(() => {
  let filtered = users.value

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(user => 
      user.firstName?.toLowerCase().includes(query) ||
      user.lastName?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.toLowerCase().includes(query)
    )
  }

  // Status filter
  if (statusFilter.value) {
    filtered = filtered.filter(user => {
      if (statusFilter.value === 'active') return user.isActive
      if (statusFilter.value === 'inactive') return !user.isActive
      return true
    })
  }

  // Gender filter
  if (genderFilter.value) {
    filtered = filtered.filter(user => user.gender === genderFilter.value)
  }

  return filtered
})

// Helper functions
const getUserName = (user) => {
  return `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'ไม่ระบุ'
}

const getUserInitial = (user) => {
  const name = getUserName(user)
  return name.charAt(0).toUpperCase()
}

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
    month: 'short',
    day: 'numeric'
  })
}

// API functions
const loadUsers = async () => {
  try {
    loading.value = true
    const BASE_URL = 'http://localhost:3001'
    const data = await $fetch(BASE_URL + '/api/admin/registrants', {
      credentials: 'include'
    })
    users.value = data
  } catch (error) {
    console.error('Error loading users:', error)
    alert('เกิดข้อผิดพลาดในการโหลดข้อมูล')
  } finally {
    loading.value = false
  }
}

const refreshData = () => {
  loadUsers()
}

const viewUserDetails = (user) => {
  selectedUser.value = user
}

const toggleUserStatus = async (user) => {
  try {
    const BASE_URL = 'http://localhost:3001'
    await $fetch(BASE_URL + '/api/admin/registrants', {
      method: 'PUT',
      body: {
        userId: user._id,
        isActive: !user.isActive
      },
      credentials: 'include'
    })
    
    user.isActive = !user.isActive
  } catch (error) {
    console.error('Error updating user status:', error)
    alert('เกิดข้อผิดพลาดในการอัปเดตสถานะ')
  }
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

// Load data on mount
onMounted(() => {
  loadUsers()
})
</script>

<style scoped>
/* Custom styles if needed */
</style>
