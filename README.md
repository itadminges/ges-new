# ges-new

GES Quality Education website — Global Education Services Company (GES), Muscat, Sultanate of Oman.

## Structure

- `react-app/` — React + Vite single-page app (the deployable site).
  - `src/pages/` — inner pages (About, Schools, Operational, Partner, Careers, News, Contact, Legal, 404).
  - `src/components/` — header, footer, page banner and homepage sections.
  - `src/data/gesData.js` — all site content (from ges.om).
  - `public/` — images, PDFs, theme CSS/fonts, sitemap, robots and hosting rewrite rules.

## Develop

```bash
cd react-app
npm install
npm run dev
```

## Build & deploy

```bash
cd react-app
npm run build      # outputs to react-app/dist
npm run preview    # serve the production build locally
```

Upload the contents of `react-app/dist/` to the web server. SPA fallback rules are included for
Apache (`.htaccess`), Netlify (`_redirects`) and Vercel (`vercel.json`).
