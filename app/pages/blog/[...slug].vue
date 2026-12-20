<script setup lang="ts">
const route = useRoute()
const siteUrl = 'https://dominikpanek.pl'

if (!route.params.slug) {
  await navigateTo('/blog', { replace: true })
}

// Ścieżki w bazie Nuxt Content są bez końcowego ukośnika
const contentPath = route.path.replace(/\/+$/, '')

const { data: page } = await useAsyncData(`blog-${contentPath}`, () =>
  queryCollection('blog').path(contentPath).first()
)

// Szkice (published: false) zwracają 404, żeby nie wpadły do indeksu
if (!page.value || page.value.published !== true) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  })
}

const article = page.value

const title =
  article.seo?.title || article.metaTitle || article.title || 'Blog'

const description =
  article.seo?.description ||
  article.metaDescription ||
  article.description ||
  'Artykuły i publicystyka Dominika Panka.'

const keywords = [
  ...((article.seo as { keywords?: string[] } | undefined)?.keywords ?? []),
  ...(article.keywords ?? []),
]

const author = article.author || 'Dominik Panek'
const published = new Date(article.date).toISOString()
const modified = article.updatedAt
  ? new Date(article.updatedAt).toISOString()
  : undefined

const image = article.image
  ? new URL(article.image, siteUrl).toString()
  : `${siteUrl}/og-image.png`

useSeoMeta({
  title,
  description,
  keywords: keywords.length ? [...new Set(keywords)].join(', ') : undefined,
  author,

  ogTitle: title,
  ogDescription: description,
  ogType: 'article',
  ogImage: image,
  ogImageAlt: article.imageAlt || article.title,
  // Wymiary podajemy tylko dla domyślnej grafiki OG
  ogImageWidth: article.image ? undefined : 1200,
  ogImageHeight: article.image ? undefined : 630,
  twitterImage: image,

  articlePublishedTime: published,
  articleModifiedTime: modified,
  articleAuthor: [`${siteUrl}/about`],
  articleSection: article.category,
  articleTag: article.tags,
})

const { data: otherArticles } = await useAsyncData(`related-${contentPath}`, () =>
  queryCollection('blog')
    .where('published', '=', true)
    .select('path', 'title', 'description', 'date', 'category', 'tags')
    .order('date', 'DESC')
    .all()
)

// Najpierw wpisy z tej samej kategorii i ze wspólnymi tagami, potem najnowsze
const relatedArticles = computed(() => {
  const tags = new Set(article.tags ?? [])

  return (otherArticles.value ?? [])
    .filter(other => other.path !== article.path)
    .map(other => ({
      ...other,
      score:
        (other.category && other.category === article.category ? 2 : 0) +
        (other.tags ?? []).filter(tag => tags.has(tag)).length,
    }))
    .sort((a, b) =>
      b.score - a.score ||
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 3)
})

const dateFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const formatDate = (value?: string | Date) =>
  value ? dateFormatter.format(new Date(value)) : ''

const showUpdated =
  !!article.updatedAt &&
  formatDate(article.updatedAt) !== formatDate(article.date)

// Autor i wydawca wskazują na tożsamość z nuxt.config (schemaOrg.identity)
useSchemaOrg([
  defineArticle({
    '@type': 'BlogPosting',
    headline: article.title,
    description,
    image,
    datePublished: published,
    dateModified: modified ?? published,
    keywords: keywords.length ? [...new Set(keywords)] : undefined,
    articleSection: article.category,
    inLanguage: 'pl-PL',
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Start', item: '/' },
      { name: 'Blog', item: '/blog' },
      { name: article.title },
    ],
  }),
])
</script>

<template>
  <div class="mx-auto max-w-3xl pb-16">
    <NuxtLink
      to="/blog"
      class="mb-8 inline-flex items-center gap-2 text-sm text-[var(--app-muted)] hover:text-[var(--app-accent)]"
    >
      ← Wszystkie wpisy
    </NuxtLink>

    <article>
      <header class="mb-10 border-b border-[var(--app-border)] pb-8">
        <p
          v-if="article.category"
          class="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--app-accent)]"
        >
          {{ article.category }}
        </p>

        <h1
          class="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-[var(--app-heading)] md:text-5xl"
        >
          {{ article.title }}
        </h1>

        <p
          v-if="article.description"
          class="mb-6 text-lg leading-relaxed text-[var(--app-muted)] md:text-xl"
        >
          {{ article.description }}
        </p>

        <p class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--app-muted)]">
          <NuxtLink to="/about" class="font-medium text-[var(--app-foreground)] hover:text-[var(--app-accent)]">
            {{ author }}
          </NuxtLink>
          <span aria-hidden="true">·</span>
          <time :datetime="published">{{ formatDate(article.date) }}</time>
          <template v-if="showUpdated">
            <span aria-hidden="true">·</span>
            <span>
              aktualizacja:
              <time :datetime="modified">{{ formatDate(article.updatedAt) }}</time>
            </span>
          </template>
        </p>
      </header>

      <div class="article-content">
        <ContentRenderer :value="article" />
      </div>

      <footer
        v-if="article.tags?.length"
        class="mt-12 flex flex-wrap gap-2 border-t border-[var(--app-border)] pt-8"
      >
        <span class="sr-only">Tagi:</span>
        <span
          v-for="tag in article.tags"
          :key="tag"
          class="rounded-full border border-[var(--app-border)] px-3 py-1 text-xs text-[var(--app-muted)]"
        >
          {{ tag }}
        </span>
      </footer>
    </article>

    <section v-if="relatedArticles.length" class="mt-16" aria-labelledby="related-heading">
      <h2 id="related-heading" class="mb-6 text-2xl font-bold tracking-tight">
        Przeczytaj też
      </h2>

      <div class="grid gap-4">
        <article
          v-for="related in relatedArticles"
          :key="related.path"
          class="rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-5 transition-colors hover:bg-[var(--app-surface-hover)]"
        >
          <p class="mb-1 text-xs text-[var(--app-muted)]">
            <span v-if="related.category">{{ related.category }} · </span>
            <time :datetime="new Date(related.date).toISOString()">{{ formatDate(related.date) }}</time>
          </p>
          <h3 class="text-lg font-bold">
            <NuxtLink :to="related.path" class="hover:text-[var(--app-accent)]">
              {{ related.title }}
            </NuxtLink>
          </h3>
          <p v-if="related.description" class="mt-2 text-sm text-[var(--app-muted)]">
            {{ related.description }}
          </p>
        </article>
      </div>
    </section>
  </div>
</template>
