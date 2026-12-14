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
