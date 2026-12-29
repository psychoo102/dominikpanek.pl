<script setup lang="ts">
import {
  House,
  FolderKanban,
  NotebookText,
  UserRound,
  Sun,
  Moon,
} from '@lucide/vue'

const theme = useCookie<'dark' | 'light'>('dp-theme', {
  default: () => 'dark',
  sameSite: 'lax',
})

const navigation = [
  { label: 'Start', to: '/', icon: House },
  { label: 'Projekty', to: '/projects', icon: FolderKanban },
  { label: 'Blog', to: '/blog', icon: NotebookText },
  { label: 'O mnie', to: '/about', icon: UserRound },
]

const route = useRoute()
const siteUrl = 'https://dominikpanek.pl'

// Canonical bez końcowego ukośnika i bez parametrów zapytania
const canonicalUrl = computed(() => {
  const path = route.path.replace(/\/+$/, '')
  return `${siteUrl}${path || '/'}`
})

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

useHead(() => ({
  htmlAttrs: {
    lang: 'pl',
    'data-theme': theme.value,
  },
  titleTemplate: (titleChunk) =>
    titleChunk ? `${titleChunk} | Dominik Panek` : 'Dominik Panek',
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-latin-wght-normal.woff2', crossorigin: 'anonymous' },
    { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-latin-ext-wght-normal.woff2', crossorigin: 'anonymous' },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Dominik Panek — blog', href: '/feed.xml' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
    { rel: 'shortcut icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/android-chrome-192x192.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
}))

useSeoMeta({
  title: 'Dziennikarstwo, technologie i projekty',
  description:
    'Oficjalna strona Dominika Panka. Publicystyka, dziennikarstwo, technologie i autorskie projekty.',
  ogSiteName: 'Dominik Panek',
  ogLocale: 'pl_PL',
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogImage: `${siteUrl}/og-image.png`,
  ogImageAlt: 'Dominik Panek — dziennikarstwo, technologie i projekty',
  twitterCard: 'summary_large_image',
  twitterImage: `${siteUrl}/og-image.png`,
})
</script>

<template>
  <div class="flex min-h-screen flex-col pb-20 md:pb-0">
    <a
      href="#tresc"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-background"
    >
      Przejdź do treści
    </a>

    <!-- Header -->
    <header class="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="text-lg font-semibold tracking-tight">
          Dominik<span class="text-accent">.</span>
        </NuxtLink>

        <!-- Desktop navigation -->
        <nav class="hidden items-center gap-8 md:flex" aria-label="Nawigacja główna">
          <NuxtLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            class="text-sm text-muted transition-colors hover:text-foreground"
            active-class="!text-accent"
            :exact-active-class="item.to === '/' ? '!text-accent' : ''"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Theme switch -->
        <button
          type="button"
          @click="toggleTheme"
          class="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:bg-surface"
          :aria-label="theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'"
        >
          <Sun v-if="theme === 'dark'" :size="16" />
          <Moon v-else :size="16" />

          <span>{{ theme === 'dark' ? 'Jasny' : 'Ciemny' }}</span>
        </button>
      </div>
    </header>

    <!-- Page content -->
    <main id="tresc" class="mx-auto w-full max-w-6xl flex-1 px-6 py-12" tabindex="-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-border">
      <div class="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <span class="text-sm text-muted">
          © {{ new Date().getFullYear() }} Dominik Panek
        </span>

        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <SocialLinks class="-ml-2 sm:ml-0" />

          <NuxtLink to="/privacy" class="text-sm text-muted transition-colors hover:text-foreground">
            Prywatność
          </NuxtLink>

          <span class="text-sm text-muted">
            Built with Nuxt and 💖.
          </span>
        </div>
      </div>
    </footer>

    <!-- Mobile bottom navigation -->
    <nav
      class="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      aria-label="Nawigacja główna (mobilna)"
    >
      <div class="mx-auto grid max-w-md grid-cols-4 px-2 pt-2">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :aria-label="item.label"
          class="group flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-muted transition-colors hover:text-foreground"
          active-class="!text-accent"
          :exact-active-class="item.to === '/' ? '!text-accent' : ''"
        >
          <component
            :is="item.icon"
            :size="21"
            :stroke-width="1.8"
            class="transition-transform group-active:scale-90"
          />

          <span class="text-[11px] font-medium">
            {{ item.label }}
          </span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>