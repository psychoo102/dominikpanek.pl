
<script setup lang="ts">
const { data: articles } = await useAsyncData('blog-index', () =>
  queryCollection('blog')
    .where('published', '=', true)
    .order('date', 'DESC')
    .all()
)

const dateFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function formatDate(value?: string | Date) {
  return value ? dateFormatter.format(new Date(value)) : ''
}

useSeoMeta({
  title: 'Blog',
  description:
    'Artykuły, publicystyka i komentarze Dominika Panka — o mediach, technologiach i sprawach, które warto poruszać.',
  ogTitle: 'Blog | Dominik Panek',
  ogDescription: 'Artykuły, publicystyka i komentarze Dominika Panka.',
})
</script>

<template>
  <main>
    <header class="mb-12">
      <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-accent)]">
        Publikacje
      </p>

      <h1 class="mb-4 text-4xl font-bold">
        Blog
      </h1>

      <p class="max-w-2xl text-[var(--app-muted)]">
        Artykuły, publicystyka i komentarze dotyczące spraw, które warto poruszać.
      </p>
    </header>

    <section class="space-y-6">
      <article
        v-for="article in articles"
        :key="article.path"
        class="rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6"
      >
        <time
          :datetime="new Date(article.date).toISOString()"
          class="mb-2 block text-sm text-[var(--app-muted)]"
        >
          {{ formatDate(article.date) }}
        </time>

        <h2 class="text-xl font-bold">
          <NuxtLink
            :to="article.path"
            class="hover:text-[var(--app-accent)]"
          >
            {{ article.title }}
          </NuxtLink>
        </h2>

        <p class="mt-3 text-[var(--app-muted)]">
          {{ article.description }}
        </p>
      </article>
    </section>
  </main>
</template>
