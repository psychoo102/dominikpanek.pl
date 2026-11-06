
<script setup lang="ts">
useSeoMeta({
  title: 'Projekty',
  description:
    'Moje projekty programistyczne, eksperymenty technologiczne i rozwiązania tworzone od podstaw.',
  ogTitle: 'Projekty | Dominik Panek',
  ogDescription:
    'Zobacz projekty, nad którymi pracuję — od infrastruktury serwerowej po własne aplikacje.',
})

const projects = [
  {
    number: '01',
    name: 'OASIS MMO',
    category: 'Game development',
    status: 'W aktywnym rozwoju',
    statusType: 'active',
    description:
      'Projekt nowoczesnego multiplayer RPG inspirowanego koncepcją OASIS z Ready Player One. Świat, w którym gracze mogą rozwijać własne postacie, podejmować pracę, prowadzić działalność i budować swoją pozycję.',
    details:
      'Projekt obejmuje własną architekturę serwera, system kont, ekonomię gry oraz rozbudowane mechaniki rozgrywki. Zależy mi na stworzeniu pełnoprawnego świata MMORPG, a nie kolejnego serwera z kilkoma skryptami.',
    technologies: ['C#', 'SlipeServer', 'Nuxt', 'NestJS', 'PostgreSQL'],
    link: 'https://oasismmo.com',
    linkLabel: 'Strona projektu',
  },
  {
    number: '02',
    name: 'HL Relay [NAZWA ROBOCZA]',
    category: 'Networking & infrastructure',
    status: 'Eksperymentalny',
    statusType: 'experimental',
    description:
      'Projekt infrastruktury proxy/relay dla serwerów Counter-Strike 1.6. Celem jest stworzenie warstwy pośredniczącej, która pozwoli na bardziej elastyczne zarządzanie ruchem pomiędzy graczami a serwerami.',
    details:
      'Eksperymentuję z protokołem GoldSrc, routingiem połączeń i mechanizmami komunikacji z serwerami gry. Projekt jest również okazją do poznania ograniczeń starego protokołu sieciowego i sposobów jego rozszerzania.',
    technologies: ['Networking', 'GoldSrc', 'UDP', 'Rust'],
    link: null,
    linkLabel: null,
  },
  {
    number: '03',
    name: 'GoldSrc Query Emulator',
    category: 'Networking & reverse engineering',
    status: 'Prototyp',
    statusType: 'experimental',
    description:
      'Niewielki serwer UDP emulujący odpowiedzi protokołu zapytań GoldSrc. Pozwala eksperymentować z tym, w jaki sposób zewnętrzne narzędzia rozpoznają serwery Counter-Strike 1.6.',
    details:
      'Projekt powstał między innymi po to, żeby sprawdzić zachowanie katalogów serwerów i narzędzi monitorujących wobec niestandardowych odpowiedzi A2S_INFO.',
    technologies: ['Rust', 'UDP', 'GoldSrc', 'A2S_INFO'],
    link: null,
    linkLabel: null,
  },
]

const statusClasses = {
  active: 'border-[var(--app-accent)]/30 text-[var(--app-accent)]',
  experimental: 'border-[var(--app-secondary)]/30 text-[var(--app-secondary)]',
}
</script>

<template>
  <main class="space-y-16 pb-20">
    <!-- Header -->
    <section class="relative overflow-hidden pt-12 md:pt-20">
      <div
        class="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--app-accent)] opacity-[0.07] blur-[100px]"
      />

      <div class="relative max-w-4xl">
        <p
          class="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--app-accent)]"
        >
          Portfolio / Projekty
        </p>

        <h1
          class="mb-8 text-4xl font-black leading-tight tracking-tight md:text-6xl"
        >
          Pomysły, które
          <span class="text-[var(--app-accent)]">zamieniam w rzeczywistość.</span>
        </h1>

        <p class="max-w-3xl text-lg leading-relaxed text-[var(--app-muted)] md:text-xl">
          Projekty programistyczne, eksperymenty technologiczne i rozwiązania
          tworzone z ciekawości. Niektóre są rozwijane, inne dopiero
          sprawdzają swoje możliwości.
        </p>
      </div>
    </section>

    <!-- Projects -->
    <section>
      <div class="mb-8 flex items-end justify-between gap-4">
        <div>
          <p
            class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
          >
            Wybrane realizacje
          </p>

          <h2 class="text-3xl font-bold tracking-tight">
            Nad czym pracuję?
          </h2>
        </div>

        <span class="font-mono text-sm text-[var(--app-muted)]">
          {{ projects.length.toString().padStart(2, '0') }} PROJECTS
        </span>
      </div>

      <div class="space-y-6">
        <article
          v-for="project in projects"
          :key="project.number"
          class="group rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 transition-colors hover:border-[var(--app-accent)]/50 md:p-8"
        >
          <div class="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="font-mono text-sm text-[var(--app-accent)] p-2" style="margin-right: 0.5rem;">
                {{ project.number }}
              </span>

              <span class="text-xs uppercase tracking-widest text-[var(--app-muted)]">
                {{ project.category }}
              </span>
            </div>

            <span
              class="rounded-full border px-3 py-1 text-xs"
              :class="statusClasses[project.statusType]"
            >
              {{ project.status }}
            </span>
          </div>

          <div class="grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 class="mb-4 text-2xl font-bold tracking-tight md:text-3xl">
                {{ project.name }}
              </h3>

              <p class="mb-5 leading-relaxed text-[var(--app-muted)]">
                {{ project.description }}
              </p>

              <p class="text-sm leading-relaxed text-[var(--app-muted)] opacity-80">
                {{ project.details }}
              </p>
            </div>

            <div class="flex flex-col justify-between gap-8">
              <div>
                <p class="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--app-muted)]">
                  Technologie i obszary
                </p>

                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="technology in project.technologies"
                    :key="technology"
                    class="rounded-lg border border-[var(--app-border)] px-3 py-2 text-xs text-[var(--app-foreground)]"
                  >
                    {{ technology }}
                  </span>
                </div>
              </div>

              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-sm font-semibold text-[var(--app-accent)] transition-colors hover:text-[var(--app-secondary)]"
              >
                {{ project.linkLabel }}
                <span aria-hidden="true">↗</span>
              </a>

              <span
                v-else
                class="text-xs text-[var(--app-muted)]"
              >
                Więcej informacji wkrótce
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Closing -->
    <section class="rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-8 md:p-10" style="margin-top: 2rem;">
      <p
        class="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]"
      >
        Ciąg dalszy nastąpi
      </p>

      <h2 class="mb-4 text-2xl font-bold md:text-3xl">
        To dopiero początek.
      </h2>

      <p class="max-w-2xl leading-relaxed text-[var(--app-muted)]">
        Portfolio będzie rozwijać się razem z projektami. Nie zależy mi
        na pokazywaniu wyłącznie gotowych produktów — interesuje mnie
        również proces ich powstawania, eksperymenty i rozwiązane po drodze problemy.
      </p>

      <NuxtLink
        to="/about"
        class="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--app-accent)] hover:text-[var(--app-secondary)]"
      >
        Dowiedz się więcej o mnie
        <span aria-hidden="true">→</span>
      </NuxtLink>
    </section>
  </main>
</template>
