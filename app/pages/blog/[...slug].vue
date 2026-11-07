
<script setup lang="ts">
const route = useRoute()

if (!route.params.slug) {
  await navigateTo('/blog', { replace: true })
}

const { data: page } = await useAsyncData(
  `page-${route.path}`,
  () => queryCollection('content').path(route.path).first()
)

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  })
}

const title = computed(
  () => page.value?.seo?.title || page.value?.title || 'Blog'
)

const description = computed(
  () =>
    page.value?.seo?.description ||
    page.value?.description ||
    'Artykuły i publicystyka Dominika Panka.'
)

const canonicalUrl = computed(
  () => `https://dominikpanek.pl${route.path.replace(/\/?$/, '/')}`
)

useSeoMeta({
  title,
  description,

  ogTitle: title,
  ogDescription: description,
  ogUrl: canonicalUrl,
  ogType: 'article',
  ogLocale: 'pl_PL',
  ogSiteName: 'Dominik Panek',

  articlePublishedTime: () =>
    page.value?.date
      ? new Date(page.value?.meta.date).toISOString()
      : undefined,

  author: () => page.value?.meta.author || 'Dominik Panek',

  twitterCard: 'summary_large_image',
})

const structuredData = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',

  headline: title.value,
  description: description.value,

  url: canonicalUrl.value,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': canonicalUrl.value,
  },

  datePublished: page.value?.meta.date
    ? new Date(page.value?.meta.date).toISOString()
    : undefined,

  author: {
    '@type': 'Person',
    name: page.value?.meta.author || 'Dominik Panek',
    url: 'https://dominikpanek.pl/about',
  },

  publisher: {
    '@type': 'Person',
    name: 'Dominik Panek',
    url: 'https://dominikpanek.pl',
  },

  inLanguage: 'pl-PL',
}))

useHead(() => ({
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl.value,
    },
  ],

  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(structuredData.value),
    },
  ],
}))
</script>

<template>
  <article class="article-content">
    <ContentRenderer
      v-if="page"
      :value="page"
    />
  </article>
</template>
