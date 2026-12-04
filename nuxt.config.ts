import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-06',

  modules: [
    '@nuxt/content',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/image',
    '@nuxt/hints',
    '@nuxt/scripts',
    '@nuxtjs/i18n',
    '@formkit/auto-animate/nuxt',
    'nuxt-schema-org',
  ],

  site: {
    url: 'https://dominikpanek.pl',
    name: 'Dominik Panek',
    // Indeksowanie tylko z gałęzi produkcyjnej, podglądy PR dostają noindex
    indexable: process.env.WORKERS_CI_BRANCH
      ? process.env.WORKERS_CI_BRANCH === 'master'
      : true,
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  devtools: { enabled: true },
})