# dominikpanek.pl

Personal portfolio and blog built with Nuxt 4. A place to showcase my projects, share technical articles, and document things I'm working on.

**Live:** [dominikpanek.pl](https://dominikpanek.pl)

## About

This repository contains the source code of my personal website.

The website combines a personal portfolio with a blog focused on software development, technology, and my own projects.

## Tech Stack

- [Nuxt 4](https://nuxt.com/) — application framework
- [Vue 3](https://vuejs.org/) — UI framework
- [TypeScript](https://www.typescriptlang.org/) — type safety
- [Tailwind CSS 4](https://tailwindcss.com/) — styling
- [Nuxt Content](https://content.nuxt.com/) — content management
- [Cloudflare Pages](https://pages.cloudflare.com/) — hosting and deployment
- [pnpm](https://pnpm.io/) — package manager

## Features

- Responsive design
- Dark and light themes
- Project portfolio
- Markdown-based blog powered by Nuxt Content
- SEO metadata and Open Graph support
- Mobile-friendly navigation

## Getting Started

### Requirements

- Node.js (LTS)
- pnpm

### Installation

Clone the repository:

```bash
git clone https://github.com/psychoo102/dominikpanek.pl.git
cd dominikpanek.pl
```

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

The website will be available at `http://localhost:3000`.

### Production Build

```bash
pnpm build
```

To preview the production build locally:

```bash
pnpm preview
```

## Project Structure

```text
.
├── app/
│   ├── assets/       # Global styles and assets
│   ├── components/   # Reusable Vue components
│   ├── pages/        # Application routes
│   └── ...
├── content/          # Blog articles and content
├── public/           # Static public assets
├── nuxt.config.ts    # Nuxt configuration
├── content.config.ts # Nuxt Content configuration
└── package.json
```

## Deployment

The website is deployed using Cloudflare Pages.

Production deployments are triggered by changes pushed to the configured Git branch.

## Analytics

Privacy-friendly visit statistics run on a self-hosted [Umami](https://umami.is/) instance.
Set `NUXT_PUBLIC_UMAMI_WEBSITE_ID` as a **build** variable to enable them; without it no script is loaded.
Outbound link clicks are tracked with `data-track` and `data-track-name` attributes.

## License

The source code and content in this repository are provided for personal and portfolio purposes.

Unless explicitly stated otherwise, all rights to the website content, articles, graphics, and personal materials are reserved by their respective owners.
