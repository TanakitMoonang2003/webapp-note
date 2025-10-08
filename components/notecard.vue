<template>
    <div class="bg-white shadow rounded-lg p-4 flex justify-between items-start">
      <p class="text-gray-700">{{ note }}</p>
      <button
        @click="$emit('delete')"
        class="text-red-500 hover:text-red-700 ml-4"
      >
        ✕
      </button>
    </div>
  </template>
  
  <script setup lang="ts">
  defineProps<{ note: string }>();
  </script>
  