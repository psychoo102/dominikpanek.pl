<script setup lang="ts">
useSeoMeta({
  title: 'Dziennikarstwo, technologie i projekty',
  description:
    'Oficjalna strona Dominika Panka. Publicystyka, dziennikarstwo, technologie i autorskie projekty.',
  ogTitle: 'Dominik Panek — dziennikarstwo, technologie i projekty',
  ogDescription:
    'Publicystyka, artykuły o technologiach i autorskie projekty programistyczne Dominika Panka.',
})
</script>

<template>
  <section class="py-20 md:py-32">
    <p class="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-accent">
      Welcome to my corner of the internet
    </p>

    <h1 class="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
      Hi, I'm Dominik.
      <span class="text-muted">I build things and explore ideas.</span>
    </h1>

    <p class="mt-8 max-w-xl text-lg leading-relaxed text-muted">
      A place where I share my projects, technical experiments,
      thoughts and things I'm passionate about.
    </p>

    <div class="mt-10 flex flex-wrap gap-4">
      <NuxtLink
        to="/projects"
        class="rounded-lg bg-accent px-6 py-3 font-medium text-background hover:opacity-90"
      >
        Explore projects
      </NuxtLink>

      <NuxtLink
        to="/blog"
        class="rounded-lg border border-border px-6 py-3 hover:bg-surface"
      >
        Read my blog
      </NuxtLink>
    </div>
  </section>
</template>
