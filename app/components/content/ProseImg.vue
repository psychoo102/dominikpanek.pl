<script setup lang="ts">
// Obrazki w artykułach są optymalizowane wcześniej (WebP w public/),
// więc renderujemy zwykły <img> bez przepuszczania przez @nuxt/image.
defineProps<{
  src: string
  alt?: string
  width?: string | number
  height?: string | number
  loading?: 'lazy' | 'eager'
}>()
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="loading"
    decoding="async"
  >
</template>
