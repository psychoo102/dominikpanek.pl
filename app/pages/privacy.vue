<script setup lang="ts">
useSeoMeta({
  title: 'Prywatność',
  description:
    'Jakie dane o odwiedzinach zbiera dominikpanek.pl, po co i czego nie zapisuje.',
  ogTitle: 'Prywatność | Dominik Panek',
  ogDescription: 'Jakie dane o odwiedzinach zbiera ta strona i czego nie zapisuje.',
})
</script>

<template>
  <div class="max-w-3xl space-y-10 pb-20 pt-8 leading-relaxed text-muted md:pt-12">
    <section>
      <h1 class="mb-6 text-4xl font-black tracking-tight text-foreground md:text-5xl">
        Prywatność
      </h1>
      <p>
        Prowadzę statystyki odwiedzin, żeby wiedzieć, które teksty są czytane i skąd
        trafiają tu czytelnicy. Korzystam z programu Umami na własnym serwerze.
        Statystyki nie używają plików cookie, nie ma tu reklam i nie przekazuję tych
        danych firmom reklamowym.
      </p>
    </section>

    <section>
      <h2 class="mb-3 text-2xl font-bold text-foreground">Co zapisują statystyki</h2>
      <ul class="list-disc space-y-1.5 pl-5">
        <li>odwiedzoną podstronę i stronę, z której nastąpiło wejście,</li>
        <li>przeglądarkę, system, rodzaj urządzenia, rozmiar ekranu i język,</li>
        <li>przybliżoną lokalizację (kraj, region, miasto),</li>
        <li>kliknięcia linków do projektów i profili społecznościowych.</li>
      </ul>
      <p class="mt-4">
        Adres IP nie jest zapisywany w statystykach. Służy tylko do ustalenia lokalizacji
        i utworzenia skrótu, który co miesiąc się zmienia.
      </p>
    </section>

    <section>
      <h2 class="mb-3 text-2xl font-bold text-foreground">Pliki cookie</h2>
      <p>
        Strona zapisuje jedno własne ciasteczko, <code>dp-theme</code>, które pamięta wybór
        jasnego lub ciemnego motywu.
      </p>
    </section>
  </div>
</template>
