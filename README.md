# mildlydiverting.github.io

An index page for my small tools and experiments, published at
<https://mildlydiverting.github.io/>.

Built with [Eleventy](https://www.11ty.dev/) and styled with tokens from the
mildlydiverting.com design system (`md-design-system`).

## Working on it

```sh
npm install     # first time only
npm start       # dev server at http://localhost:8080
npm run build   # builds to _site/
```

Pushing to `main` builds and publishes the site with GitHub Actions
(`.github/workflows/pages.yml`).

## Adding a project

1. Add an entry to a section in `src/_data/sections.json`.
2. For a picture, either set `image` to a URL, or add a 16:9 image (1600 × 900 is plenty) to `src/images/`,
   named after the project's `slug` — e.g. `reading-list.webp`. AVIF, WebP,
   JPEG and PNG all work. Without one, the card shows a plain placeholder.

## Files

- `src/index.njk` — the page
- `src/_includes/base.njk` — the HTML shell, header and footer
- `src/_data/` — site details (`site.json`) and the sections and projects (`sections.json`)
- `src/css/tokens.css` — colours, type, space; light and dark via `light-dark()`
- `src/css/main.css` — reset, composition, blocks (CUBE CSS)
- `src/js/theme-toggle.js` — the Light / Dark / System switcher
