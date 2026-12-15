# [www.jolman.me](https://www.jolman.me)

## Welcome to my site's source!
This is a mostly static SPA that contains my main website :)

### Tech Stack:
- Preact + preact-iso
- Tailwind + daisyUI
- Vite
- Bun
- Vercel

## Usage

-   `bun dev` - Starts a dev server at http://localhost:5173/

-   `bun build` - Builds for production, emitting to `dist/`. Prerenders all found routes in app to static HTML

-   `bun preview` - Starts a server at http://localhost:4173/ to test production build locally

---

<h2 align="left">
  <img height="64" width="64" src="./src/assets/preact.svg">
</h2>

## Prerendering and verification

Vite follows the navigation links at build time and renders the five public pages plus a noindex 404 page. The home page imports its ASCII art as text. The résumé route starts with a Markdown snapshot from GitHub in both the HTML and its lazy-loaded JavaScript. After hydration the browser requests the latest version. A failed refresh keeps the snapshot. If the build cannot reach GitHub, the PDF link still ships and the browser retries.

Run `bun run build` followed by `bun scripts/check-pages.ts` to check the generated HTML and metadata. With Node 24 behind an environment proxy, use `NODE_USE_ENV_PROXY=1 bun run build` to include the résumé snapshot.

Vite preview serves the fallback HTML with status 200. To test the actual HTTP 404 and permanent blog redirect, run `bun scripts/check-pages.ts https://your-preview.vercel.app` against an accessible Vercel preview.
