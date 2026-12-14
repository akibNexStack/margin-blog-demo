# Margin — React demo blog

A responsive two-view React single-page application: journal home (`/`) and article detail (`/blog/:slug`). Includes four demo articles, category filters, search, browser history navigation, and a fallback page. Content is static; no backend is required.

## Run

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Vercel

Run `npx vercel --prod` in this directory after signing in to Vercel. The included `vercel.json` configures the build and SPA deep-link fallback. Alternatively import this directory's repository into Vercel as a Vite project.

Demo photos load from Unsplash and fonts from Google Fonts, requiring an internet connection.

## Live audit fixture

Open `/fix-test` using the “Fix test” navigation link. `src/FixTestPage.jsx` deliberately contains duplicate H1s, vague link text, an incorrect canonical, and a fixed-width image without srcSet/sizes. Image variant URLs are provided (internet required). Capture before and after a real source fix at the same URL and viewport; use a 390px viewport to expose image overflow. Canonical changes require DOM inspection and do not change screenshots. These are test fixtures, not verified successful audit fixes.

## Additional intentional audit issues

`/fix-test` links to isolated missing-H1, multiple-H1, duplicate-heading and broken-image fixtures. The correct image is `public/images/quiet-landscape.svg`. `/field-notes` is deliberately unlinked, with related plain text on `/fix-test`; discover it via `public/sitemap.xml` and `public/robots.txt`. Use a JavaScript-rendering crawler for this React SPA. These fixtures intentionally fail audits.
