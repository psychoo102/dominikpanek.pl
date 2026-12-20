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
    'Poznaj mnie bliżej. Dominik Panek — student dziennikarstwa, pasjonat technologii i kreatywnego tworzenia. Jeden człowiek, wiele światów.',
  ogTitle: 'Dominik Panek — Jeden człowiek. Wiele światów.',
  ogDescription:
    'Technologia, dziennikarstwo i kreatywność. Kilka słów o mnie, moich zainteresowaniach i sposobie tworzenia.',
  ogType: 'profile',
})

const areas = [
  {
    number: '01',
    title: 'Technologia',
    description:
      'Od programowania i projektowania systemów, przez infrastrukturę serwerową, aż po eksperymentowanie z protokołami sieciowymi. Lubię zaglądać pod maskę gotowych rozwiązań, poznawać mechanizmy ich działania i sprawdzać, co mogę zbudować samodzielnie.',
    tags: ['Software development', 'Networking', 'Infrastructure'],
  },
  {
    number: '02',
    title: 'Dziennikarstwo',
    description:
      'Rozwijam się w pisaniu tekstów, artykułów, newsów i felietonów. Interesuje mnie opisywanie rzeczywistości, zadawanie pytań, docieranie do informacji i przedstawianie tematów z różnych perspektyw.',
    tags: ['Publicystyka', 'Media', 'Research'],
  },
  {
    number: '03',
    title: 'Kreatywność',
    description:
      'Lubię tworzyć, eksperymentować i poznawać nowe dziedziny. Od montażu wideo i produkcji muzycznej, przez game design, projektowanie interfejsów i modele 3D, aż po wymyślanie historii oraz całych wirtualnych światów.',
    tags: ['Game design', 'UI/UX', 'Creative projects'],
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
            Student dziennikarstwa na Uniwersytecie Radomskim,
            pasjonat technologii i kreatywnego tworzenia.
            Od programowania i mediów, przez eksperymentowanie
            z nowymi dziedzinami, aż po własne projekty i wirtualne światy.
          </p>

          <div class="mt-9 flex flex-wrap items-center gap-3">
            <span
              class="rounded-full border border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2 text-xs font-medium text-[var(--app-muted)]"
            >
              Journalism student
            </span>

            <span
              class="rounded-full border border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2 text-xs font-medium text-[var(--app-muted)]"
            >
              Technology enthusiast
            </span>

            <span
              class="rounded-full border border-[var(--app-border)] bg-[var(--app-surface)] px-4 py-2 text-xs font-medium text-[var(--app-muted)]"
            >
              Creator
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

    <!-- About -->
    <section class="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-16">
      <div>
        <p
          class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
        >
          01 / Moja historia
        </p>

        <h2 class="text-3xl font-bold tracking-tight">
          Od ciekawości do tworzenia.
        </h2>
      </div>

      <div class="space-y-5 text-base leading-relaxed text-[var(--app-muted)]">
        <p>
          Od lat związany z informatyką, komputerami, serwerami i
          programowaniem. Zaczynałem od prostych przeróbek gotowych
          skryptów, dostosowując je do własnych oczekiwań i pomysłów.
          Z czasem samo modyfikowanie istniejących rozwiązań przestało
          mi wystarczać. Chciałem wiedzieć, jak działają poszczególne
          mechanizmy, co znajduje się pod ich powierzchnią i czy jestem
          w stanie stworzyć coś podobnego samodzielnie.
        </p>

        <p>
          Dzisiaj programowanie traktuję przede wszystkim jako jedną
          z umiejętności pozwalających mi realizować własne pomysły.
          To narzędzie kreatywnego wyrażania siebie, eksperymentowania
          i budowania rzeczy, które wcześniej istniały jedynie
          w mojej wyobraźni. Od niewielkich aplikacji, przez rozbudowane
          systemy, aż po całe wirtualne światy.
        </p>

        <p>
          Poza tym rozwijam się również w obszarze tworzenia treści —
          od tekstów i artykułów, przez newsy, aż po felietony.
          Z ciekawości i chęci zdobywania nowej wiedzy oraz doświadczeń
          zdarzało mi się również zagłębiać w zupełnie inne dziedziny
          kreatywnej pracy.
        </p>

        <p>
          Próbowałem również swoich sił w tworzeniu materiałów na
          platformy społecznościowe, takie jak YouTube, TikTok czy
          Instagram. Zajmowałem się zarówno przygotowywaniem materiałów
          wideo, jak i transmisjami na żywo. Obecnie nie prowadzę już
          tej działalności, ale nie traktuję tego rozdziału jako
          zamkniętego — od pewnego czasu chodzi mi po głowie powrót
          do tworzenia i ponowne znalezienie swojego miejsca wśród
          internetowych twórców.
        </p>

        <p>
          Próbowałem swoich sił również w montażu wideo, produkcji
          muzycznej i game designie. Ten ostatni interesuje mnie
          szczególnie szeroko: od programowania gier i tworzenia
          prostych modeli 3D, przez projektowanie interfejsów
          użytkownika (UI/UX), aż po wymyślanie światów i pisanie
          historii, które mogłyby stać się podstawą gry.
        </p>

        <p>
          Nie zawsze chodzi o to, żeby osiągnąć perfekcję w każdej
          z tych dziedzin. Czasami wystarczy, że wpadnę na jakiś pomysł —
          „O, a może dzisiaj stworzę to i to?” — i nagle okazuje się,
          że następne kilka godzin spędzam na poznawaniu tajników
          czegoś zupełnie nowego. Lubię zaglądać za kulisy różnych
          dziedzin, sprawdzać, jak wyglądają od środka, zdobywać nowe
          umiejętności i przekonywać się, jak wiele jestem już w stanie
          osiągnąć, łącząc ze sobą wszystko, czego nauczyłem się
          do tej pory.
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
          02 / Moja filozofia
        </p>

        <blockquote
          class="max-w-4xl text-2xl font-semibold leading-relaxed tracking-tight md:text-4xl"
        >
          „Nie chcę już tworzyć żadnych reguł. Jestem marzycielem.
          Tworzę światy”
        </blockquote>

        <p class="mt-6 text-sm text-[var(--app-muted)]">
          James Halliday, <span class="italic">Ready Player One</span>
        </p>

        <div class="mt-8 h-px w-16 bg-[var(--app-accent)] opacity-60"></div>

        <div class="mt-8 max-w-2xl space-y-5 leading-relaxed text-[var(--app-muted)]">
          <p>
            To chyba ten cytat, który najlepiej oddaje to, kim jestem
            i jak podchodzę do tworzenia. Niezależnie od tego, czego
            się podejmuję, nie lubię sztywno trzymać się reguł ani
            gotowych rozwiązań. Zawsze szukam w tym wszystkim
            własnej drogi.
          </p>

          <p>
            Na początku było słowo… a w moim przypadku — pomysł.
            Nie ma większego znaczenia, czy chodzi o napisanie
            prostego programu, zaprojektowanie całego systemu od
            podstaw, stworzenie historii, dopisanie własnego
            zakończenia do już istniejącej opowieści, czy nawet
            zaplanowanie i wymyślenie całego wirtualnego świata.
            Każdy z tych pomysłów jest dla mnie kolejną okazją,
            żeby sprawdzić samego siebie.
          </p>

          <p>
            Lubię przekonywać się, na jakim etapie jestem, do czego
            jestem już zdolny i jak wiele potrafię osiągnąć,
            wykorzystując zdobyte dotychczas umiejętności.
            A jeszcze bardziej ciekawi mnie, dokąd zaprowadzi mnie
            ta wiedza i jakie pomysły przyjdzie mi zrealizować
            w przyszłości.
          </p>
        </div>
      </div>
    </section>

    <!-- Areas -->
    <section>
      <div class="mb-10">
        <p
          class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-accent)]"
        >
          03 / Obszary zainteresowań
        </p>

        <h2 class="text-3xl font-bold tracking-tight">
          Różne drogi, jeden cel: tworzyć.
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