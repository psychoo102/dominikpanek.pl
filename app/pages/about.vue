<script setup lang="ts">
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      type: 'image/webp',
      href: '/images/about-portrait-706.webp',
      imagesrcset: '/images/about-portrait-420.webp 420w, /images/about-portrait-706.webp 706w',
      imagesizes: '(min-width: 768px) 420px, calc(100vw - 3rem)',
      fetchpriority: 'high',
    },
  ],
})

useSeoMeta({
  title: 'O mnie',
  description:
    'Dominik Panek — student dziennikarstwa na Uniwersytecie Radomskim, programista i twórca. Piszę artykuły, buduję własne systemy i serwery gier, tworzę.',
  ogTitle: 'Dominik Panek — Jeden człowiek. Wiele światów.',
  ogDescription:
    'Dziennikarstwo, technologia i tworzenie. Kim jestem, czym się zajmuję i jak podchodzę do nowych pomysłów.',
  ogType: 'profile',
})

const areas = [
  {
    number: '01',
    title: 'Dziennikarstwo',
    description:
      'Piszę artykuły, newsy i felietony. Zadaję pytania, docieram do źródeł i opisuję tematy z różnych perspektyw — od spraw lokalnych po bezpieczeństwo IT.',
    tags: ['Publicystyka', 'Newsy', 'Research'],
  },
  {
    number: '02',
    title: 'Technologia',
    description:
      'Programuję aplikacje i systemy, stawiam serwery i rozbieram protokoły sieciowe na części. Najbardziej lubię zaglądać pod maskę gotowych rozwiązań i budować własne.',
    tags: ['Programowanie', 'Sieci', 'Infrastruktura'],
  },
  {
    number: '03',
    title: 'Tworzenie',
    description:
      'Game design, interfejsy, modele 3D, montaż wideo i muzyka, a od niedawna także transmisje na żywo jako PS7CH0 na Kicku i TikToku.',
    tags: ['Game design', 'UI/UX', 'Streaming'],
  },
]
</script>

<template>
  <div class="space-y-24 pb-20">
    <!-- Intro -->
    <section class="relative overflow-hidden pt-8 md:pt-12">
      <div
        class="pointer-events-none absolute -left-40 -top-20 h-96 w-96 rounded-full bg-[var(--app-accent)] opacity-[0.07] blur-[120px]"
      ></div>

      <div
        class="relative grid items-center gap-12 md:grid-cols-[1fr_0.8fr] md:gap-16 px-4 md:px-2 py-6"
      >
        <!-- Intro text -->
        <div class="relative z-10 px-2 py-4">
          <p
            class="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--app-accent)]"
          >
            Kilka słów o mnie
          </p>

          <h1
            class="mb-5 text-5xl font-black leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
          >
            Dominik
            <span class="block text-[var(--app-accent)]">
              Panek.
            </span>
          </h1>

          <h2
            class="mb-7 text-2xl font-semibold leading-tight tracking-tight md:text-3xl"
          >
            Jeden człowiek.
            <span class="text-[var(--app-accent)]">
              Wiele światów.
            </span>
          </h2>

          <p
            class="max-w-xl text-lg leading-relaxed text-[var(--app-muted)] md:text-xl"
          >
            Studiuję dziennikarstwo na Uniwersytecie Radomskim, programuję
            i tworzę własne projekty. Piszę o tym, co mnie porusza, buduję to,
            czego mi brakuje, i sprawdzam, jak działają rzeczy pod powierzchnią.
          </p>

          <div class="mt-9 flex flex-wrap items-center gap-3">
            <span
              class="rounded-full border border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2 text-xs font-medium text-[var(--app-muted)]"
            >
              Student dziennikarstwa
            </span>

            <span
              class="rounded-full border border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2 text-xs font-medium text-[var(--app-muted)]"
            >
              Programista
            </span>

            <span
              class="rounded-full border border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2 text-xs font-medium text-[var(--app-muted)]"
            >
              Twórca
            </span>
          </div>

          <SocialLinks :size="20" class="mt-6 -ml-2" />
        </div>

        <!-- Portrait -->
        <div class="relative mx-auto w-full max-w-[420px]">
          <div
            class="pointer-events-none absolute -inset-5 rounded-3xl bg-[var(--app-accent)] opacity-[0.08] blur-3xl"
          ></div>

          <div
            class="relative overflow-hidden rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] shadow-2xl"
          >
            <img
              src="/images/about-portrait-706.webp"
              srcset="/images/about-portrait-420.webp 420w, /images/about-portrait-706.webp 706w"
              sizes="(min-width: 768px) 420px, calc(100vw - 3rem)"
              width="706"
              height="1536"
              alt="Dominik Panek w cyberpunkowej scenerii"
              class="aspect-[9/16] w-full object-cover object-center"
              fetchpriority="high"
              decoding="async"
            />

            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
            ></div>

            <div class="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <div class="mb-3 h-px w-10 bg-[var(--app-accent)]"></div>

              <p
                class="font-mono text-xs font-semibold tracking-[0.2em] text-white"
              >
                HUMAN / LVL 27
              </p>

              <p class="mt-2 text-xs text-white/60">
                Somewhere between reality and imagination.
              </p>
            </div>
          </div>

          <div
            class="pointer-events-none absolute -bottom-3 -right-3 h-16 w-16 rounded-br-2xl border-b border-r border-[var(--app-accent)] opacity-60"
          ></div>
        </div>
      </div>
    </section>

    <!-- Areas -->
    <section>
      <div class="mb-10">
        <p
          class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-accent)]"
        >
          01 / Czym się zajmuję
        </p>

        <h2 class="text-3xl font-bold tracking-tight">
          Piszę, programuję, tworzę.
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

    <!-- Story -->
    <section class="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
      <div>
        <p
          class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
        >
          02 / Moja historia
        </p>

        <h2 class="text-3xl font-bold tracking-tight">
          Od przeróbek do własnych światów.
        </h2>
      </div>

      <div class="space-y-5 text-base leading-relaxed text-[var(--app-muted)]">
        <p>
          Zaczynałem od przerabiania cudzych skryptów pod własne pomysły.
          Szybko przestało mi to wystarczać — chciałem wiedzieć, jak te
          mechanizmy działają i czy potrafię zbudować coś podobnego od zera.
          Dziś programowanie jest dla mnie narzędziem: sposobem na zamienianie
          pomysłów w działające aplikacje, systemy i serwery gier.
        </p>

        <p>
          Równolegle rozwijałem się w pisaniu — dziś studiuję dziennikarstwo
          i publikuję tu swoje teksty. Po drodze próbowałem też montażu,
          produkcji muzycznej i tworzenia treści na YouTube, TikToka
          i Instagrama. Teraz sprawdzam się w streamingu — nie traktuję go
          jak pracy, tylko jako hobby i okazję do rozwoju.
        </p>

        <p>
          Nie muszę być ekspertem we wszystkim. Często zaczyna się od myśli
          „a może dzisiaj zrobię to?”, a kończy na kilku godzinach poznawania
          czegoś zupełnie nowego. Najwięcej satysfakcji daje mi moment,
          w którym umiejętności z różnych dziedzin zaczynają się łączyć.
        </p>
      </div>
    </section>

    <!-- Philosophy -->
    <section
      class="relative overflow-hidden rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-8 md:p-12"
    >
      <div
        class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[var(--app-accent)] opacity-[0.06] blur-[90px]"
      ></div>

      <div class="relative">
        <p
          class="mb-6 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
        >
          03 / Moja filozofia
        </p>

        <blockquote
          class="max-w-4xl text-2xl font-semibold leading-relaxed tracking-tight md:text-4xl"
        >
          „Nie chcę już więcej zasad. Jestem marzycielem, buduję światy”
        </blockquote>

        <p class="mt-6 text-sm text-[var(--app-muted)]">
          James Halliday, <span class="italic">Ready Player One</span>
        </p>

        <div class="mt-8 h-px w-16 bg-[var(--app-accent)] opacity-60"></div>

        <p class="mt-8 max-w-2xl leading-relaxed text-[var(--app-muted)]">
          Ten cytat najlepiej oddaje moje podejście. Nie trzymam się sztywno
          reguł ani gotowych schematów — szukam własnej drogi. Prosty program,
          system projektowany od podstaw, historia czy cały wirtualny świat:
          każdy pomysł jest okazją, żeby sprawdzić, do czego jestem już zdolny
          i dokąd mogę dojść dalej.
        </p>
      </div>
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
          <span
            class="inline-block transition-transform group-hover:translate-x-2"
          >
            →
          </span>
        </h2>

        <p class="mt-3 text-sm text-[var(--app-muted)]">
          Rozwiązania, eksperymenty i pomysły przekute w rzeczywistość.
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
          <span
            class="inline-block transition-transform group-hover:translate-x-2"
          >
            →
          </span>
        </h2>

        <p class="mt-3 text-sm text-[var(--app-muted)]">
          Obserwacje, komentarze i tematy warte poruszenia.
        </p>
      </NuxtLink>
    </section>
  </div>
</template>