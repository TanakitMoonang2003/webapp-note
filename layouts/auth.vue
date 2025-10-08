<template>
  <div class="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center p-4">
    <slot />
  </div>
</template>

<script setup>
useHead({ titleTemplate: (chunk) => (chunk ? `${chunk} · Note App` : 'Note App') })
</script>


