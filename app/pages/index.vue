<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Dziennikarstwo, technologie i projekty',
  description:
    'Oficjalna strona Dominika Panka. Publicystyka, dziennikarstwo, technologie i autorskie projekty.',
  ogTitle: 'Dominik Panek — dziennikarstwo, technologie i projekty',
  ogDescription:
    'Publicystyka, artykuły o technologiach i autorskie projekty programistyczne Dominika Panka.',
})

const { data: latestArticles } = await useAsyncData('home-latest-articles', () =>
  queryCollection('blog')
    .where('published', '=', true)
    .select('path', 'title', 'description', 'date', 'category')
    .order('date', 'DESC')
    .limit(3)
    .all()
)

const featuredProjects = projects.slice(0, 3)

const dateFormatter = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const formatDate = (value?: string | Date) =>
  value ? dateFormatter.format(new Date(value)) : ''
</script>

<template>
  <div class="space-y-24 pb-12">
    <section class="py-16 md:py-28">
      <p class="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-accent">
        Dziennikarstwo · technologie · projekty
      </p>

      <h1 class="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
        Cześć, jestem Dominik.
        <span class="text-muted">Piszę, tworzę i sprawdzam nowe pomysły.</span>
      </h1>

      <p class="mt-8 max-w-xl text-lg leading-relaxed text-muted">
        Student dziennikarstwa na Uniwersytecie Radomskim i pasjonat technologii.
        Publikuję tu artykuły i publicystykę, opisuję swoje projekty
        programistyczne oraz eksperymenty z sieciami i serwerami gier.
      </p>

      <div class="mt-10 flex flex-wrap gap-4">
        <NuxtLink
          to="/projects"
          class="rounded-lg bg-accent px-6 py-3 font-medium text-background hover:opacity-90"
        >
          Zobacz projekty
        </NuxtLink>

        <NuxtLink
          to="/blog"
          class="rounded-lg border border-border px-6 py-3 hover:bg-surface"
        >
          Czytaj bloga
        </NuxtLink>
      </div>
    </section>

    <section v-if="latestArticles?.length" aria-labelledby="latest-heading">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-secondary)]">
            Blog
          </p>
          <h2 id="latest-heading" class="text-3xl font-bold tracking-tight">
            Najnowsze wpisy
          </h2>
        </div>

        <NuxtLink to="/blog" class="text-sm text-muted hover:text-accent">
          Wszystkie wpisy →
        </NuxtLink>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="article in latestArticles"
          :key="article.path"
          class="flex flex-col rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 transition-colors hover:bg-[var(--app-surface-hover)]"
        >
          <p class="mb-3 text-xs text-[var(--app-muted)]">
            <span v-if="article.category">{{ article.category }} · </span>
            <time :datetime="new Date(article.date).toISOString()">{{ formatDate(article.date) }}</time>
          </p>

          <h3 class="mb-3 text-lg font-bold leading-snug">
            <NuxtLink :to="article.path" class="hover:text-[var(--app-accent)]">
              {{ article.title }}
            </NuxtLink>
          </h3>

          <p v-if="article.description" class="text-sm leading-relaxed text-[var(--app-muted)]">
            {{ article.description }}
          </p>
        </article>
      </div>
    </section>

    <section aria-labelledby="projects-heading">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--app-accent)]">
            Portfolio
          </p>
          <h2 id="projects-heading" class="text-3xl font-bold tracking-tight">
            Wybrane projekty
          </h2>
        </div>

        <NuxtLink to="/projects" class="text-sm text-muted hover:text-accent">
          Wszystkie projekty →
        </NuxtLink>
      </div>

      <div class="grid gap-5 md:grid-cols-3">
        <article
          v-for="project in featuredProjects"
          :key="project.number"
          class="flex flex-col rounded-2xl border border-[var(--app-border)] p-6"
        >
          <p class="mb-3 font-mono text-xs text-[var(--app-accent)]">
            {{ project.category }}
          </p>

          <h3 class="mb-3 text-lg font-bold">
            {{ project.name }}
          </h3>

          <p class="mb-5 text-sm leading-relaxed text-[var(--app-muted)]">
            {{ project.description }}
          </p>

          <div class="mt-auto flex flex-wrap gap-2">
            <span
              v-for="tech in project.technologies.slice(0, 4)"
              :key="tech"
              class="rounded-full border border-[var(--app-border)] px-3 py-1 text-xs text-[var(--app-muted)]"
            >
              {{ tech }}
            </span>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
