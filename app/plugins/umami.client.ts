// Statystyki odwiedzin (Umami). Ładują się, gdy przy budowaniu ustawiono NUXT_PUBLIC_UMAMI_WEBSITE_ID.
export default defineNuxtPlugin(() => {
  const { umami } = useRuntimeConfig().public
  if (!umami.websiteId) return

  useHead({
    script: [
      {
        src: `${umami.url}/script.js`,
        defer: true,
        'data-website-id': umami.websiteId,
        // Podglądy PR i localhost nie trafiają do statystyk
        'data-domains': 'dominikpanek.pl,www.dominikpanek.pl',
        'data-exclude-hash': 'true',
      },
    ],
  })

  // Kliknięcia linków oznaczonych data-track="Zdarzenie" data-track-name="Co kliknięto".
  // Własny nasłuch zamiast data-umami-event: nigdy nie wstrzymuje otwarcia linku.
  document.addEventListener(
    'click',
    (event) => {
      const link = (event.target as Element | null)?.closest?.<HTMLElement>('[data-track]')
      if (link?.dataset.track) {
        window.umami?.track(link.dataset.track, { nazwa: link.dataset.trackName ?? '' })
      }
    },
    true
  )
})
