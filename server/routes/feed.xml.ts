const SITE_URL = 'https://dominikpanek.pl'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler(async (event) => {
  const articles = await queryCollection(event, 'blog')
    .where('published', '=', true)
    .order('date', 'DESC')
    .all()

  const items = articles
    .map((article) => {
      const url = `${SITE_URL}${article.path}`
      const categories = [article.category, ...(article.tags ?? [])]
        .filter(Boolean)
        .map(category => `      <category>${escapeXml(category as string)}</category>`)
        .join('\n')

      return [
        '    <item>',
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(article.date).toUTCString()}</pubDate>`,
        `      <dc:creator>${escapeXml(article.author || 'Dominik Panek')}</dc:creator>`,
        article.description
          ? `      <description>${escapeXml(article.description)}</description>`
          : '',
        categories,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  const lastBuildDate = articles[0]
    ? new Date(articles[0].updatedAt || articles[0].date).toUTCString()
    : new Date().toUTCString()

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Dominik Panek — blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Artykuły, publicystyka i komentarze Dominika Panka.</description>
    <language>pl-PL</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
})
