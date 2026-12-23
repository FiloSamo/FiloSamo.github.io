# Filippo Samorì — Portfolio

Personal portfolio website hosted on **GitHub Pages** at [filipposamori.me](https://filipposamori.me).

Refactored from a single static HTML/CSS/JS page into a modular, content-driven site built with **Astro 5**, **Tailwind CSS v4**, and **TypeScript**.

## Tech Stack

- **Framework**: [Astro 5](https://astro.build/) (static output, Content Layer API, built-in WebP image optimization)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) + `@tailwindcss/typography`
- **Language**: TypeScript (strict mode via `astro/tsconfigs/strict`)
- **Maps**: [Leaflet](https://leafletjs.com/) bundled via npm (interactive map centered on Forlì, Italy)
- **Fonts**: `Domine` (editorial serif), `Inter` (body/UI), `JetBrains Mono` (metadata & tags)
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages

## Project Structure

```text
FiloSamo.github.io/
├── .github/workflows/
│   └── deploy.yml                  # Automated build & deploy to GitHub Pages
├── public/
│   ├── CNAME                       # Custom domain (filipposamori.me)
│   ├── filippo_samori_cv.pdf       # Downloadable CV
│   ├── smart&hack.pdf              # Hackathon project PDF
│   ├── icons/                      # Favicon, navbar icon, Leaflet marker icons
│   └── media/                      # Project videos (MP4) and animated GIFs
├── src/
│   ├── assets/images/              # Static images optimized automatically by Astro
│   ├── components/
│   │   ├── layout/                 # Navbar.astro, Footer.astro
│   │   ├── sections/               # Hero, AboutSection, ExperienceSection, ProjectsSection
│   │   └── ui/                     # ProjectCard, LocationMap, SocialLinks
│   ├── content/
│   │   ├── projects/               # 12 Markdown files (one per project)
│   │   ├── experience/             # 4 Markdown files (roles & internships)
│   │   └── education/              # 3 Markdown files (academic path)
│   ├── data/
│   │   └── site.ts                 # Typed site config (bio, nav, socials, skills, map)
│   ├── layouts/
│   │   └── BaseLayout.astro        # Shared HTML shell, SEO/OpenGraph, fonts, reveal observer
│   ├── pages/
│   │   ├── index.astro             # Homepage
│   │   └── projects/[slug].astro   # Dedicated detail page generated for each project
│   ├── styles/
│   │   └── global.css              # Tailwind v4 design tokens & utility styles
│   └── content.config.ts           # Zod schemas for Content Collections
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Editing Content

Most updates do not require editing any HTML, CSS, or Astro components:

- **Add or edit a project**: create/update a `.md` file inside `src/content/projects/`. Both the homepage card (with category filtering) and the dedicated `/projects/<slug>` page are generated automatically.
- **Add or edit experience**: create/update a `.md` file inside `src/content/experience/`.
- **Add or edit education**: create/update a `.md` file inside `src/content/education/`.
- **Update bio, skills, links, or map coordinates**: edit `src/data/site.ts`.
- **Update the CV**: replace `public/filippo_samori_cv.pdf`.

All Markdown frontmatter is validated at build time against the Zod schemas defined in `src/content.config.ts`.

### Project Frontmatter Example

```yaml
---
title: "Project Title"
year: 2026
summary: "Short summary shown on the homepage card."
category: "Robotics" # Robotics | AI & Vision | Control & Simulation | Hardware & IoT | Software
tags: ["ROS 2", "C++"]
image: "../../assets/images/example.png"
imageAlt: "Accessible image description"
video: "/media/demo.mp4" # optional
repoUrl: "https://github.com/FiloSamo/repo" # optional
featured: false # optional (spans 2 columns on desktop)
order: 1
---

Full project write-up written in **Markdown**.
```

## Local Development

Requires Node.js 18+ (tested with Node 22).

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server (http://localhost:4321)
npm run check    # Run Astro & TypeScript diagnostics + schema validation
npm run build    # Build production static site into dist/
npm run preview  # Preview the production build locally
```

## Deployment (GitHub Pages)

The repository includes `.github/workflows/deploy.yml`, which automatically builds the Astro site and deploys it to GitHub Pages on every push to `main` (and supports manual runs via `workflow_dispatch`).

To enable it on GitHub:
1. Open **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions**.
3. The custom domain (`filipposamori.me`) is preserved automatically via `public/CNAME`.
