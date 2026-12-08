# Maua Adventures

The new website of [Maua Adventures](https://mauaadventures.com), a locally owned tour operator
in Moshi, Tanzania: Kilimanjaro climbs, other treks, safaris and day trips. Every page is
prerendered in 20 languages and served from Vercel.

## Features

- **20 languages**: English without a prefix, every other language under its own path
  (`/de`, `/fr`, `/ar`, `/zh-Hant`), Arabic right to left, a font per script that only loads
  on pages in that script.
- **Static pages**: the build prerenders every page in every language; only the redirect to a
  returning visitor's language runs on the server.
- **Light and dark**: follows the system until the visitor flips the switch, without a flash
  on load.
- **No tracking**: no analytics, no cookies before a visitor picks a language, nothing loaded
  from other servers.
- **Accessible**: every page is checked with axe (WCAG 2.1 AA) in the end-to-end tests.
- **Findable**: titles, descriptions, hreflang, JSON-LD, a social image per page, robots.txt
  and sitemap.xml, all written at build time ([docs/seo.md](docs/seo.md)).

## Stack

|               |                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------- |
| Framework     | [TanStack Start](https://tanstack.com/start) (Vite 8, Nitro) with prerendering                 |
| UI            | React 19 with the React Compiler, Tailwind CSS 4, Phosphor icons                               |
| Languages     | [Paraglide JS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) with the URL strategy |
| Motion and 3D | GSAP, three.js with React Three Fiber and drei                                                 |
| Quality       | Biome (every rule on), strict TypeScript, Vitest + Testing Library, Playwright + axe           |
| Hosting       | Vercel                                                                                         |

## Getting started

Requirements: Node 24 (see `.node-version`) and pnpm (`corepack enable`).

```sh
pnpm install
pnpm dev          # http://127.0.0.1:3230
```

## Scripts

| Command                            |                                                                                         |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| `pnpm dev`                         | Dev server with HMR and the TanStack devtools                                           |
| `pnpm build` / `pnpm start`        | Production build with prerendered pages / run it with Node (`.output/server/index.mjs`) |
| `pnpm check`                       | Typecheck, lint and unit tests                                                          |
| `pnpm lint` / `pnpm lint:fix`      | Biome lint and format check / autofix                                                   |
| `pnpm test` / `pnpm test:coverage` | Vitest (unit and UI projects)                                                           |
| `pnpm test:e2e`                    | Playwright against a production build, desktop and phone                                |
| `pnpm i18n`                        | Compile the Paraglide messages into `src/paraglide`                                     |
| `pnpm lighthouse [url]`            | Lighthouse on eight pages, mobile and desktop, report in `docs/lighthouse/`             |

## Project structure

```
src/
  routes/            file routes; __root.tsx holds the document, header and footer
  components/        site chrome: header, footer, error and not-found pages
  lib/               isomorphic code: the page list, utilities
  build/             build-time helpers used by vite.config.ts (prerender output for Vercel)
  styles/tokens.css  design tokens, the only place with colours and fonts
  styles.css         Tailwind and the mapping of tokens to utilities
messages/            UI strings, one JSON file per locale (English is the source)
project.inlang/      Paraglide project settings
content/             text, data and images scraped from the old site (read-only)
public/              static files: logo, favicons, photos
e2e/                 Playwright specs and helpers
test/                Vitest setup
docs/                conventions, design directions, reference copies from other repos
```

How the repository is set up and why is in [docs/conventions.md](docs/conventions.md). Rules
for coding agents are in [AGENTS.md](AGENTS.md).

## Deployment (Vercel)

1. Import the repository in Vercel. `vercel.json` sets the framework (TanStack Start), the
   install command and `pnpm build`; Node comes from `.node-version` and `engines`.
2. `main` deploys to production, every pull request gets a preview.
3. The build writes the prerendered pages to `.vercel/output/static` and one function for
   everything else.

Any other Node host works too: `pnpm build && pnpm start`.

The site lives at https://maua-adventures.vercel.app until mauaadventures.com points at Vercel
(#14). Every absolute URL (canonicals, hreflang, sitemap, social images, JSON-LD) comes from
`siteOrigin` in `src/lib/site.ts`; change it to `https://mauaadventures.com` in the same step.
The rest of the switch is in [docs/seo.md](docs/seo.md).

## License

The code is under the [MIT License](LICENSE). The texts, photos, logo and brand of Maua
Adventures are not: they belong to Maua Adventures Limited.
