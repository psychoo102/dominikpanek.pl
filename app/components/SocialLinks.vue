<script setup lang="ts">
import { socialLinks } from '~/data/social'

withDefaults(defineProps<{ size?: number }>(), { size: 18 })
</script>

<template>
  <ul class="flex items-center gap-1" aria-label="Profile w mediach społecznościowych">
    <li v-for="link in socialLinks" :key="link.name">
      <a
        :href="link.url"
        target="_blank"
        rel="me noopener noreferrer"
        :aria-label="link.name"
        :title="link.name"
        data-track="Social"
        :data-track-name="link.name"
        class="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface)] hover:text-[var(--app-accent)]"
      >
        <svg
          :width="size"
          :height="size"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path :d="link.path" />
        </svg>
      </a>
    </li>
  </ul>
</template>
