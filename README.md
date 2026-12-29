# Virginia DBE Transportation Association (VDTA)

A clean, zero-WordPress rebuild of [vadbe.org](https://vadbe.org) built with **React + TypeScript + Vite + Tailwind CSS**, fully managed through **Pages CMS** (`.pages.yml`) with all content, layout sections, typography, colors, fonts, and CSS overrides stored in `.mdx` files.

## What Changed vs. Legacy WordPress Site
- **Zero WordPress / Elementor runtime overhead** (removed jQuery, 23 unused Events Addon assets, hidden placeholder DOM sections, and exposed user/REST metadata).
- **Fixed mixed-content font bug** — `Poppins` loads cleanly over HTTPS and can be swapped to any Google Font in `content/settings/theme.mdx`.
- **Fixed broken navigation & anchors** — removed fake dropdown arrows on items without submenus (real dropdowns appear automatically if you add children in `site.mdx`), fixed dead `#joinvtda` / `#Upcoming` / `#talktous` / `#visitus` anchors, and linked the actual VDTA Membership Form PDFs.
- **Fixed `/events/` feed** — replaces the empty Elementor Pro `posts.cards` widgets with a live MDX-driven Events & Meetings collection (`content/events/*.mdx`).

## Pages CMS Architecture (`.pages.yml`)
Every element on the site is editable via [Pages CMS](https://pagescms.org):
- **`content/settings/theme.mdx`** — Global color palette, Google Fonts URL, font families, desktop/tablet/mobile type scale, button styles, layout spacing, and raw global `customCss`.
- **`content/settings/site.mdx`** — Site title, SEO defaults, favicons, header logo/height/colors/nav items (with optional submenus), footer copy/email/links, and 404 copy.
- **`content/pages/*.mdx`** — Modular block-based page sections (`splitHero`, `bannerHero`, `centeredText`, `boardGrid`, `profileCard`, `mapSplit`, `eventsFeed`, `richContent`), per-section styles/anchors/custom CSS, plus optional MDX body content.
- **`content/events/*.mdx`** — Events & Meetings collection (including `vdta-legislative-day.mdx`) rendered on `/events` and `/events/:slug` (plus legacy `/:slug`).
- **`public/media/images/` & `public/media/documents/`** — Pages CMS media libraries for images and downloadable PDFs.

## Local Development

```bash
npm install
npm run dev
```

## Validation & Production Build

```bash
npm run validate:cms
npm run build
```
