# ges-new

GES Quality Education website — English-language build based on the reference
school-group site, rebranded for Global Education Services Company (GES), Muscat,
Sultanate of Oman.

## Structure

- `react-app/` — React + Vite single-page app (the primary deployable site).
  - `src/` — React components (`Header`, `Footer`, `PageView`, `VideoModal`).
  - `public/pages/` — per-route page data (JSON: title + HTML payload).
  - `public/routes-manifest.json` — route → page-data mapping (549 routes).
  - `public/search-index.json` — client-side search index.
  - `public/assets/` — GES logo and favicon.
  - `public/wp-content/` — relative symlink to the shared `wp-content/` assets.
- `wp-content/` — shared theme CSS/JS, sprite, and uploaded media.
- `react-native-app/` — companion React Native app source.
- `sitemap*.xml` — GES sitemaps (domain rewritten to `www.ges.om`).

## Develop

```bash
cd react-app
npm install
npm run dev
```

## Build

```bash
cd react-app
npm run build      # outputs to react-app/dist
npm run preview    # serve the production build locally
```

## Notes

- `node_modules/` and `react-app/dist/` are intentionally not committed.
- The site is deployed under `https://www.ges.om/`.
