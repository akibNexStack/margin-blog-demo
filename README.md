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

## Writer publishing through Coding agent

The journal accepts versioned article JSON in `src/content/writer/`. Vite imports these files at build time; article pages and the journal index reuse the existing design. The four original demo stories remain intact. `.cmo/writer.json` declares this content directory, the `/blog/` URL prefix, the preview route and reserved demo slugs.

In CMO AI, open a saved Writer article and choose **Preview on website**. `/writer-preview` receives validated article data from its parent editor through `postMessage`, sanitizes its HTML and renders the real article component without storing it. It is marked noindex and never publishes content. Do not add preview messages to local storage, the article directory or the public index.

After approving the saved Writer version, choose **Prepare website article**. Coding agent prepares one JSON content change and a browser verification manifest for review. Create and review the PR, run the build and inspect its deployment preview, then merge to deploy through the existing Vercel connection. CMO verifies the exact article version and body on the live route before reporting it published.

The renderer supports SEO title/description, canonical links, optional cover images, reading time and accessible article headings. Missing cover images produce a text-first article and a journal card fallback. Existing article slugs remain stable; reserved or duplicate slugs must be changed before publication.

Verification for this setup: `npm run build`, 1440px and 390px article views, homepage listing, preview-message handshake, noindex preview and no-cover layout. Article JSON and preview messages contain no GitHub or CMS tokens.
