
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
      ? new Date(page.value.date).toISOString()
      : undefined,

  author: () => page.value?.author || 'Dominik Panek',

  twitterCard: 'summary_large_image',
})

useHead(() => ({
  link: [
    {
      rel: 'canonical',
      href: canonicalUrl.value,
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
