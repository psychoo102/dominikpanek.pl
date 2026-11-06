
<script setup lang="ts">
const theme = useCookie<'dark' | 'light'>('dp-theme', {
  default: () => 'dark',
  sameSite: 'lax',
})

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
]

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

useHead(() => ({
  htmlAttrs: {
    lang: 'pl',
    'data-theme': theme.value,
  },
  titleTemplate: (titleChunk) => {
    return titleChunk
      ? `${titleChunk} | Dominik Panek`
      : 'Dominik Panek'
  },
}))

useSeoMeta({
  title: 'Dziennikarstwo, technologie i projekty',
  description:
    'Oficjalna strona Dominika Panka. Publicystyka, dziennikarstwo, technologie i autorskie projekty.',
  ogSiteName: 'Dominik Panek',
  ogLocale: 'pl_PL',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="text-lg font-semibold tracking-tight">
          Dominik<span class="text-accent">.</span>
        </NuxtLink>

        <div class="hidden items-center gap-8 md:flex">
          <NuxtLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            class="text-sm text-muted hover:text-foreground"
          >
            {{ item.label }}
          </NuxtLink>
        </div>

        <button
          type="button"
          @click="toggleTheme"
          class="rounded-lg border border-border px-3 py-2 text-sm hover:bg-surface"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
        >
          {{ theme === 'dark' ? '☀ Light' : '☾ Dark' }}
        </button>
      </nav>
    </header>

    <main class="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <NuxtPage />
    </main>

    <footer class="border-t border-border">
      <div class="mx-auto max-w-6xl px-6 py-8 flex flex-col gap-2 sm:flex-row sm:justify-between">
        <span class="text-sm text-muted">
          © {{ new Date().getFullYear() }} Dominik Panek
        </span>

        <span class="text-sm text-muted">
          Built with Nuxt.
        </span>
      </div>
    </footer>
  </div>
</template>
