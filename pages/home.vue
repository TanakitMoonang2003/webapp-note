<template>
    <div>
      <!-- Header -->
      <div class="bg-gradient-to-r from-amber-700 to-orange-800 shadow-lg">
        <div class="max-w-6xl mx-auto px-4 py-6">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
              <h1 class="text-2xl font-bold text-white">บันทึกประจำวัน</h1>
            </div>
            <div class="flex items-center gap-2">
              <NuxtLink
                to="/setting"
                class="flex items-center gap-2 px-4 py-2  hover:bg-white/30 text-white rounded-lg transition-all"
              >
              <button
  class="flex items-center gap-2 px-6 py-3 
         bg-gradient-to-r from-sky-600 to-blue-700 
         text-white rounded-lg font-semibold 
         hover:from-sky-700 hover:to-blue-800 
         transform hover:scale-105 transition-all shadow-lg"
>
  <svg xmlns="http://www.w3.org/2000/svg" 
       class="w-5 h-5" viewBox="0 0 24 24" 
       fill="none" stroke="currentColor" 
       stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09c.7 0 1.32-.4 1.51-1a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09c0 .7.4 1.32 1 1.51a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06c-.4.4-.52 1.02-.33 1.82.19.7.81 1.32 1.51 1.32H21a2 2 0 1 1 0 4h-.09c-.7 0-1.32.4-1.51 1z"/>
  </svg>
  Settings
</button>

              </NuxtLink>
         
            </div>
          </div>
        </div>
      </div>
  
      <!-- Main Content -->
      <div class="max-w-6xl mx-auto px-4 py-8">
        <!-- Welcome & Add Button -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-3xl font-bold text-amber-900 mb-2">สวัสดี! 👋</h2>
            <p class="text-amber-700">บันทึกความรู้สึกและเรื่องราวของคุณวันนี้</p>
          </div>
      
        </div>
  
        <!-- Diary List -->
        <div v-if="loading" class="space-y-4">
          <div v-for="i in 3" :key="i" class="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
            <div class="h-6 bg-amber-100 rounded w-1/3 mb-4"></div>
            <div class="h-4 bg-amber-100 rounded w-2/3 mb-2"></div>
            <div class="h-4 bg-amber-100 rounded w-1/2"></div>
          </div>
        </div>

        <div v-else-if="diaries.length === 0" class="text-center py-16">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-24 h-24 text-amber-300 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
          </svg>
          <h3 class="text-xl font-semibold text-amber-900 mb-2">ยังไม่มีบันทึก</h3>
          <p class="text-amber-700 mb-4">เริ่มต้นบันทึกเรื่องราวของคุณวันนี้</p>
     
        </div>
  
        <div v-else class="grid gap-6">
          <div
            v-for="diary in diaries"
            :key="diary.id"
            class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div class="flex items-start justify-between mb-4">
              <div class="flex-1">
                <h3 class="text-xl font-bold text-amber-900 mb-2">{{ diary.title }}</h3>
                <div class="flex items-center gap-4 text-sm text-amber-600">
                  <span class="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    {{ diary.date }}
                  </span>
                  <span class="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    {{ diary.time }}
                  </span>
                </div>
              </div>
              <div class="flex gap-2">
                <button
                  @click="editDiary(diary)"
                  class="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
                <button
                  @click="deleteDiary(diary.id)"
                  class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
              </div>
            </div>
            <p class="text-amber-800 leading-relaxed whitespace-pre-line">{{ diary.content }}</p>
          </div>
        </div>
      </div>
  
      <!-- Add/Edit Modal -->
      <div
        v-if="showModal"
        class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        @click.self="closeModal"
      >
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div class="bg-gradient-to-r from-amber-700 to-orange-800 p-6">
            <h2 class="text-2xl font-bold text-white">
              {{ editMode ? 'แก้ไขบันทึก' : 'เพิ่มบันทึกใหม่' }}
            </h2>
          </div>
          
          <div class="p-6">
            <div class="mb-6">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                หัวข้อ
              </label>
              <input
                v-model="formData.title"
                type="text"
                 class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"
                placeholder="เขียนหัวข้อบันทึกของคุณ..."
              />
            </div>
  
            <div class="mb-6">
              <label class="block text-amber-900 text-sm font-semibold mb-2">
                เนื้อหา
              </label>
              <textarea
                v-model="formData.content"
                rows="8"
                 class="w-full pl-12 pr-4 py-3 bg-white text-amber-900 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none transition-colors"  
                placeholder="เขียนเรื่องราวของคุณที่นี่..."
              ></textarea>
            </div>
  
            <div class="flex gap-3">
              <button
                @click="saveDiary"
                class="flex-1 py-3 bg-gradient-to-r from-amber-600 to-orange-700 text-white rounded-lg font-semibold hover:from-amber-700 hover:to-orange-800 transition-all"
              >
                {{ editMode ? 'บันทึกการแก้ไข' : 'บันทึก' }}
              </button>
              <button
                @click="closeModal"
                class="flex-1 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
              >
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Floating Add Button (Mobile) -->
      <button
        @click="openAddModal"
        class="sm:hidden fixed right-4 bottom-20 rounded-full w-14 h-14 flex items-center justify-center shadow-xl text-white bg-gradient-to-r from-amber-600 to-orange-700 hover:from-amber-700 hover:to-orange-800"
        aria-label="เพิ่มบันทึก"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>
    </div>
  </template>
  
  <script setup>
  definePageMeta({ title: 'หน้าแรก' })
  const showModal = ref(false)
  const editMode = ref(false)
  const editingId = ref(null)
  
  const formData = ref({
    title: '',
    content: ''
  })
  
  const diaries = ref([])
  const loading = ref(true)

  const fetchNotes = async () => {
    try {
      const BASE_URL = 'http://localhost:3001'
      const data = await $fetch(BASE_URL + '/api/notes', { credentials: 'include' })
      const list = Array.isArray(data) ? data : []
      diaries.value = list.map(n => ({
        id: n._id,
        title: n.title,
        content: n.content,
        date: new Date(n.updatedAt || n.createdAt).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }),
        time: new Date(n.updatedAt || n.createdAt).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
      }))
    } catch (e) {
      const status = (e && e.status) || (e && e.response && e.response.status)
      if (status === 401) {
        navigateTo('/login')
        return
      }
      console.error(e)
      window.alert('โหลดบันทึกล้มเหลว')
    } finally {
      loading.value = false
    }
  }
  onMounted(async () => {
    const route = useRoute()
    await fetchNotes()
    if (route.query.add === '1') {
      openAddModal()
    }
  })
  
  const openAddModal = () => {
    editMode.value = false
    formData.value = { title: '', content: '' }
    showModal.value = true
  }
  
  const closeModal = () => {
    showModal.value = false
    formData.value = { title: '', content: '' }
    editingId.value = null
  }
  
  const saveDiary = async () => {
    if (!formData.value.title || !formData.value.content) {
      window.alert('กรุณากรอกหัวข้อและเนื้อหา')
      return
    }

    try {
      const BASE_URL = 'http://localhost:3001'
      if (editMode.value) {
        await $fetch(`${BASE_URL}/api/notes/${editingId.value}`, {
          method: 'PUT',
          body: { title: formData.value.title, content: formData.value.content },
          credentials: 'include'
        })
      } else {
        await $fetch(`${BASE_URL}/api/notes`, {
          method: 'POST',
          body: { title: formData.value.title, content: formData.value.content },
          credentials: 'include'
        })
      }
      await fetchNotes()
      closeModal()
    } catch (e) {
      console.error(e)
      window.alert('บันทึกข้อมูลล้มเหลว')
    }
  }
  
  const editDiary = (diary) => {
    editMode.value = true
    editingId.value = diary.id
    formData.value = {
      title: diary.title,
      content: diary.content
    }
    showModal.value = true
  }
  
  const deleteDiary = async (id) => {
    if (confirm('คุณต้องการลบบันทึกนี้หรือไม่?')) {
      try {
        const BASE_URL = 'http://localhost:3001'
        await $fetch(`${BASE_URL}/api/notes/${id}`, { method: 'DELETE', credentials: 'include' })
        await fetchNotes()
      } catch (e) {
        console.error(e)
        window.alert('ลบไม่สำเร็จ')
      }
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
  </script>
  
  <style scoped>
  /* ใส่ custom CSS เพิ่มเติมได้ที่นี่ */
  </style>