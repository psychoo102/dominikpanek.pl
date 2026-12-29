import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-06',

  modules: [
    // @nuxtjs/sitemap musi być przed @nuxt/content, żeby wpięła się w kolekcje
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxt/hints',
    '@nuxt/scripts',
    '@formkit/auto-animate/nuxt',
    'nuxt-schema-org',
  ],

  site: {
    url: 'https://dominikpanek.pl',
    name: 'Dominik Panek',
    description:
      'Oficjalna strona Dominika Panka. Publicystyka, dziennikarstwo, technologie i autorskie projekty.',
    defaultLocale: 'pl',
    // Jedna, spójna forma adresów (bez końcowego ukośnika) w sitemapie i canonicalach
    trailingSlash: false,
    // Indeksowanie tylko z gałęzi produkcyjnej, podglądy PR dostają noindex
    indexable: process.env.WORKERS_CI_BRANCH
      ? process.env.WORKERS_CI_BRANCH === 'master'
      : true,
  },

  sitemap: {
    // Strony z app/pages trafiają do sitemapy automatycznie,
    // wpisy bloga dochodzą z kolekcji `blog` (content.config.ts)
    exclude: ['/__nuxt_content/**'],
    defaults: {
      changefreq: 'monthly',
    },
  },

  robots: {
    disallow: ['/__nuxt_content/'],
  },

  schemaOrg: {
    identity: {
      type: 'Person',
      name: 'Dominik Panek',
      url: 'https://dominikpanek.pl',
      image: '/images/about-portrait.jpg',
      sameAs: [
        'https://github.com/psychoo102',
        'https://www.instagram.com/imps7ch0',
        'https://kick.com/imps7ch0',
        'https://www.tiktok.com/@imps7ch0',
      ],
    },
  },

  runtimeConfig: {
    public: {
      // Bez websiteId (NUXT_PUBLIC_UMAMI_WEBSITE_ID przy budowaniu) statystyki są wyłączone
      umami: {
        url: 'https://stats.toxiczone.pl',
        websiteId: '',
      },
    },
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      // `about.html` zamiast `about/index.html` — Cloudflare serwuje wtedy /about
      // bez przekierowania na /about/, więc adresy zgadzają się z canonicalami
      autoSubfolderIndex: false,
      routes: ['/', '/sitemap.xml', '/robots.txt', '/feed.xml'],
    },
  },

  devtools: { enabled: true },
})
