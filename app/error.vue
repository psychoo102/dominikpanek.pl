<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => props.error.statusCode === 404)

// Wysoki priorytet, bo layout renderuje się wewnątrz i ustawia domyślny tytuł
useSeoMeta(
  {
    title: () => (isNotFound.value ? 'Nie znaleziono strony' : 'Wystąpił błąd'),
    robots: 'noindex, follow',
  },
  { tagPriority: 'high' }
)

const { data: latestArticles } = await useAsyncData('error-latest-articles', () =>
  queryCollection('blog')
    .where('published', '=', true)
    .select('path', 'title')
    .order('date', 'DESC')
    .limit(3)
    .all()
)

// Wyjście ze stanu błędu wymaga clearError, sam NuxtLink go nie czyści
function goTo(path: string) {
  clearError({ redirect: path })
}
</script>

<template>
  <NuxtLayout>
    <section class="mx-auto max-w-2xl py-12 md:py-20">
      <p class="mb-4 font-mono text-sm font-semibold tracking-[0.2em] text-[var(--app-accent)]">
        BŁĄD {{ error.statusCode }}
      </p>

      <h1 class="mb-5 text-4xl font-black tracking-tight md:text-6xl">
        <template v-if="isNotFound">
          Tej strony tu nie ma.
        </template>
        <template v-else>
          Coś poszło nie tak.
        </template>
      </h1>

      <p class="mb-10 text-lg leading-relaxed text-[var(--app-muted)]">
        <template v-if="isNotFound">
          Adres mógł się zmienić albo strona została usunięta.
          Sprawdź, czy link jest poprawny, albo wybierz jedno z miejsc poniżej.
        </template>
        <template v-else>
          Spróbuj odświeżyć stronę za chwilę albo wróć na stronę główną.
        </template>
      </p>

      <div class="flex flex-wrap gap-4">
        <a
          href="/"
          class="rounded-lg bg-accent px-6 py-3 font-medium text-background hover:opacity-90"
          @click.prevent="goTo('/')"
        >
          Strona główna
        </a>

        <a
          href="/blog"
          class="rounded-lg border border-border px-6 py-3 hover:bg-surface"
          @click.prevent="goTo('/blog')"
        >
          Blog
        </a>

        <a
          href="/projects"
          class="rounded-lg border border-border px-6 py-3 hover:bg-surface"
          @click.prevent="goTo('/projects')"
        >
          Projekty
        </a>
      </div>

      <div v-if="isNotFound && latestArticles?.length" class="mt-16 border-t border-[var(--app-border)] pt-8">
        <h2 class="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]">
          Najnowsze wpisy
        </h2>

        <ul class="space-y-3">
          <li v-for="article in latestArticles" :key="article.path">
            <a
              :href="article.path"
              class="hover:text-[var(--app-accent)]"
              @click.prevent="goTo(article.path)"
            >
              {{ article.title }} →
            </a>
          </li>
        </ul>
      </div>
    </section>
  </NuxtLayout>
</template>
