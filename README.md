# Ambulando website

The marketing site for [Ambulando](https://ambulando.io), a workspace for working with AI agents, on your own or
with your team. It's a static site built with [Astro](https://astro.build).

## Running it

Requires Node 20 or later.

```sh
npm install
npx astro dev --port 4380   # local dev server at http://localhost:4380
npm run build               # static build into dist/
npm run preview             # serve the build
```

## Layout

```
src/
  pages/        one file per route: product/, solutions/, infrastructure/, learn/, pricing, download, contact
  components/   sections and page pieces; page-specific parts live in a folder named after the page
  data/         content shared across pages: navigation, pricing, routes, related links, announcement
  styles/       design tokens (tokens.css), shared app styles (twin.css) and scene styles
  scripts/      small client scripts (films, site behaviour)
  content/      Markdown for the legal pages
public/         static files: fonts, brand marks, people avatars, homepage films
```

## Notes

- **Publishing a page.** `src/data/routes.ts` holds each page's title and a `published` flag. An unpublished page builds
  as a placeholder (noindex) and stays out of `/sitemap.xml`. The Privacy policy and Terms are unpublished for now.
- **Theme.** The site is dark by default. Readers can switch to light from the footer's command menu (press ⌘K), and
  the choice is remembered in their browser.
- **Films.** The homepage films are rendered outside this repo. Each has a dark and a light version, in AV1 with an H.264
  fallback for browsers that can't play AV1, plus a webp poster (`public/films/<name>/`).
- **Money** on the site is in US dollars.
- **Contributing.** Work happens on short-lived branches (`page/<slug>`, `fix/<topic>`), merged to `main` with
  `--no-ff`. `CLAUDE.md` has the detailed working notes and design conventions.
