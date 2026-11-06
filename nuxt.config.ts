import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@nuxtjs/sitemap',
    '@nuxt/content',
  ],

  site: {
    url: 'https://dominikpanek.pl',
    name: 'Dominik Panek',
  },

  devtools: {
    enabled: true,
  },

  css: [
    '~/assets/css/main.css',
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  nitro: {
    prerender: {
      routes: [
        '/blog/kontrola-biletow-w-radomiu',
      ],
    },
  },

  compatibilityDate: '2026-11-06',
})