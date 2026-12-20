import { defineContentConfig, defineCollection, z } from '@nuxt/content'
import { defineSitemapSchema } from '@nuxtjs/sitemap/content'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/**/*.md',
      schema: z.object({
        date: z.date(),
        updatedAt: z.date().optional(),
        author: z.string().optional(),
        slug: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
        keywords: z.array(z.string()).optional(),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        metaTitle: z.string().optional(),
        metaDescription: z.string().optional(),
        published: z.boolean().default(false),
        sitemap: defineSitemapSchema({
          name: 'blog',
          // Szkice (published: false) nie trafiają do sitemapy
          filter: entry => entry.published === true,
          onUrl: (url, entry) => {
            const modified = entry.updatedAt || entry.date
            if (modified) url.lastmod = modified
          },
        }),
      }),
    }),
  },
})
