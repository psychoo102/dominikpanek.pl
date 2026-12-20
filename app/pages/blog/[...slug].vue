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
  <article class="article-content">
    <ContentRenderer
      v-if="page"
      :value="page"
    />
  </article>
</template>
