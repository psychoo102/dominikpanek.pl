
<script setup lang="ts">
useSeoMeta({
  title: 'O mnie',
  description:
    'Poznaj mnie bliżej. Łączę zainteresowanie technologią, programowaniem i dziennikarstwem.',
  ogTitle: 'O mnie | Dominik Panek',
  ogDescription:
    'Technologia, dziennikarstwo i projekty tworzone z ciekawości.',
  ogType: 'profile',
})
 
const areas = [
  {
    number: '01',
    title: 'Technologia',
    description:
      'Programowanie, projektowanie systemów, infrastruktura serwerowa i eksperymentowanie z nowymi rozwiązaniami. Lubię rozumieć, jak coś działa pod maską, a jeszcze bardziej — samodzielnie to zbudować.',
    tags: ['Software development', 'Backend', 'Infrastructure'],
  },
  {
    number: '02',
    title: 'Dziennikarstwo',
    description:
      'Interesuje mnie opisywanie rzeczywistości, zadawanie pytań i zwracanie uwagi na problemy, które łatwo przeoczyć. Szczególnie cenię teksty, za którymi stoją konkretne obserwacje i rzetelna praca.',
    tags: ['Publicystyka', 'Media', 'Research'],
  },
  {
    number: '03',
    title: 'Tworzenie',
    description:
      'Od pomysłu do działającego produktu. Najwięcej satysfakcji daje mi budowanie własnych projektów, testowanie koncepcji i stopniowe doprowadzanie ich do stanu, w którym mogą być używane przez innych.',
    tags: ['Projekty własne', 'Open source', 'Eksperymenty'],
  },
]
</script>

<template>
  <main class="space-y-24 pb-20">
    <!-- Intro -->
    <section class="relative overflow-hidden pt-12 md:pt-20">
      <div
        class="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--app-accent)] opacity-[0.07] blur-[100px]"
      />

      <div class="relative max-w-4xl">
        <p
          class="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--app-accent)]"
        >
          Kilka słów o mnie
        </p>

        <h1
          class="mb-8 text-4xl font-black leading-tight tracking-tight md:text-6xl"
        >
          Nie lubię ograniczać się do
          <span class="text-[var(--app-accent)]">jednej dziedziny.</span>
        </h1>

        <p
          class="max-w-3xl text-lg leading-relaxed text-[var(--app-muted)] md:text-xl"
        >
          Interesuję się technologią, programowaniem i dziennikarstwem.
          Lubię zadawać pytania, rozkładać problemy na czynniki pierwsze
          i sprawdzać, czy pomysł da się przekuć w coś rzeczywistego.
        </p>
      </div>
    </section>

    <!-- About -->
    <section class="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
      <div>
        <p
          class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
        >
          01 / Wprowadzenie
        </p>

        <h2 class="text-3xl font-bold tracking-tight">
          Z ciekawości do działania.
        </h2>
      </div>

      <div class="space-y-5 text-base leading-relaxed text-[var(--app-muted)]">
        <p>
          Najbardziej interesują mnie rzeczy, których nie da się poznać
          wyłącznie z powierzchownego opisu. Chcę wiedzieć, dlaczego coś
          działa, jakie decyzje stoją za danym rozwiązaniem i co można
          zrobić lepiej.
        </p>

        <p>
          W technologii oznacza to zaglądanie pod maskę systemów,
          eksperymentowanie z architekturą i tworzenie własnych narzędzi.
          W dziennikarstwie — dociekliwość, weryfikowanie informacji
          i zwracanie uwagi na perspektywy, które nie zawsze są słyszalne.
        </p>

        <p>
          Te dwa światy mają dla mnie więcej wspólnego, niż mogłoby się
          wydawać. W obu najważniejsze są pytania, samodzielne myślenie
          i gotowość do kwestionowania pierwszych odpowiedzi.
        </p>
      </div>
    </section>

    <!-- Areas -->
    <section>
      <div class="mb-10">
        <p
          class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-accent)]"
        >
          02 / Obszary zainteresowań
        </p>

        <h2 class="text-3xl font-bold tracking-tight">
          Co mnie napędza?
        </h2>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="area in areas"
          :key="area.number"
          class="rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 transition-colors hover:bg-[var(--app-surface-hover)]"
        >
          <span
            class="mb-8 block font-mono text-sm text-[var(--app-accent)]"
          >
            {{ area.number }}
          </span>

          <h3 class="mb-4 text-xl font-bold">
            {{ area.title }}
          </h3>

          <p class="mb-7 text-sm leading-relaxed text-[var(--app-muted)]">
            {{ area.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in area.tags"
              :key="tag"
              class="rounded-full border border-[var(--app-border)] px-3 py-1 text-xs text-[var(--app-muted)]"
            >
              {{ tag }}
            </span>
          </div>
        </article>
      </div>
    </section>

    <!-- Philosophy -->
    <section
      class="rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-8 md:p-12"
      style="margin-top: 2rem;"
    >
      <p
        class="mb-5 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
      >
        03 / Podejście
      </p>

      <blockquote
        class="max-w-4xl text-2xl font-semibold leading-relaxed tracking-tight md:text-3xl"
      >
        „Najlepszym sposobem na zrozumienie czegoś jest często spróbowanie
        zbudowania tego samodzielnie.”
      </blockquote>

      <p class="mt-6 max-w-2xl leading-relaxed text-[var(--app-muted)]">
        Nie wszystko musi od razu być idealne. Wolę eksperymentować,
        wyciągać wnioski, poprawiać błędy i stopniowo rozwijać pomysł,
        niż zatrzymać się na samym planowaniu.
      </p>
    </section>

    <!-- Links -->
    <section class="grid gap-5 md:grid-cols-2">
      <NuxtLink
        to="/projects"
        class="group rounded-2xl border border-[var(--app-border)] p-7 transition-colors hover:border-[var(--app-accent)] hover:bg-[var(--app-surface)]"
      >
        <p class="mb-3 text-sm text-[var(--app-accent)]">
          Zobacz, co tworzę
        </p>

        <h2 class="text-2xl font-bold">
          Moje projekty
          <span class="inline-block transition-transform group-hover:translate-x-2">→</span>
        </h2>

        <p class="mt-3 text-sm text-[var(--app-muted)]">
          Rozwiązania, eksperymenty i pomysły przekute w kod.
        </p>
      </NuxtLink>

      <NuxtLink
        to="/blog"
        class="group rounded-2xl border border-[var(--app-border)] p-7 transition-colors hover:border-[var(--app-secondary)] hover:bg-[var(--app-surface)]"
      >
        <p class="mb-3 text-sm text-[var(--app-secondary)]">
          Przeczytaj moje teksty
        </p>

        <h2 class="text-2xl font-bold">
          Blog i publicystyka
          <span class="inline-block transition-transform group-hover:translate-x-2">→</span>
        </h2>

        <p class="mt-3 text-sm text-[var(--app-muted)]">
          Obserwacje, komentarze i tematy warte poruszenia.
        </p>
      </NuxtLink>
    </section>
  </main>
</template>
