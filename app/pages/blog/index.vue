
<script setup lang="ts">
const { data: articles } = await useAsyncData('blog-index', async () => {
  const documents = await queryCollection('content').all()

  return documents
    .filter(article =>
      article.path.startsWith('/blog/') &&
      article.meta?.published === true
    )
    .sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
})

useSeoMeta({
  title: 'Blog',
  description: 'Artykuły, publicystyka i komentarze Dominika Panka.',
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
        <p class="mb-2 text-sm text-[var(--app-muted)]">
          {{ article.date }}
        </p>

        <NuxtLink
          :to="article.path"
          class="text-xl font-bold hover:text-[var(--app-accent)]"
        >
          {{ article.title }}
        </NuxtLink>

        <p class="mt-3 text-[var(--app-muted)]">
          {{ article.description }}
        </p>
      </article>
    </section>
  </main>
</template>
