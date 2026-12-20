# Project rules

- Stack: TanStack Start (server-rendered React) with file routes in `src/routes/`; page components stay in `src/pages/`. Why: every URL must return full HTML for search engines and AI crawlers.
- Each route sets its own title, description, canonical, Open Graph and JSON-LD in `head()`; site-wide defaults live in `src/routes/__root.tsx`. Why: crawlers read the server HTML, not client-side updates.
- No `window`, `document` or `localStorage` at module scope or during render; use `useEffect`. Why: modules are evaluated on the server.
- Unknown URLs and unknown project slugs must return HTTP 404 (`notFound()` in the loader, `notFoundComponent` on the root). Why: soft 404s hurt indexing.
- Route paths and the slugs in `src/lib/projects.ts` are public URLs: never rename them.
- Import routing helpers from `@/lib/router-compat`, not `react-router-dom`.
