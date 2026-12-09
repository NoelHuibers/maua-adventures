# Conventions

How this repository is set up and how work in it is done. It follows Noel's other repositories;
every rule below names the repository it comes from, so you can look at the original. Agents
building the site follow this file. Where it says "decision", the owner has not decided yet:
ask, do not pick.

Sources, all under `/home/huibers/repos/`:

| Repo | What we take from it |
| --- | --- |
| `nueslify` | The template: TanStack Start on Vercel, package scripts, Vite, TypeScript, Biome, Vitest, Playwright + axe, CI, README |
| `ai-simulation-harness/apps/web` ("Entwirren") | The only repo with this exact stack: TanStack Start + Paraglide JS (URL strategy) + GSAP + React Three Fiber on Vercel. Paraglide wiring, SEO head, sitemap, legal text for Vercel, AGENTS.md, PR template |
| `field` | The light/dark switch, theme tokens, Paraglide setup, AGENTS.md, Dependabot, the `localize-ui` skill |
| `Hashiwokakero` ("Hashi") | The language picker, the 20 locales, Impressum and Datenschutz, SEO for 20 languages, script fonts, RTL |
| `rhenania`, `Inklings`, `own-tv` | Checked for repeats; mostly things not to copy (see the last section) |

Verbatim copies of the code and text referred to here are in `docs/reference/`:
`tooling.md`, `theme-switch.md`, `language-switch.md`, `seo.md`, `impressum.md`,
`datenschutz.md`. Each starts with the source paths.

## Tooling & versions

Package manager pnpm, Node from `.node-version`, ESM only (`"type": "module"`), TypeScript
files run natively by Node (no `tsx`, no `.js` written by hand). Add a library at its latest
version (field AGENTS.md); the versions below are what Noel's repos use in December 2026 and
are the floor. Ranges are caret ranges with the lockfile committed (nueslify, field).
Entwirren pins exactly; we follow the template.

| Package | Version | Seen in |
| --- | --- | --- |
| `packageManager` | `pnpm@12.14.0` | field, Entwirren (nueslify: 12.11.2) |
| Node (`.node-version`, `engines`) | `24` / `">=24"` | field, nueslify CI. Hashi and Entwirren moved to 26; use whatever major the Vercel project runs, and the same in `.node-version` |
| `@tanstack/react-start` | `^1.169.7` | Entwirren |
| `@tanstack/react-router` | `^1.170.46` | Entwirren, field |
| `nitro` | `3.0.261103-rc` (exact, prerelease) | Entwirren (nueslify: 3.0.260903-beta) |
| `react`, `react-dom` | `^19.3.1` | all |
| `vite` | `^8.4.0` | field (Entwirren 8.3.8, nueslify ^8.3.4) |
| `@vitejs/plugin-react` | `^6.3.0` | field, Entwirren |
| `babel-plugin-react-compiler` + `@rolldown/plugin-babel` | `^1.0.0` + `^0.2.4` | nueslify (React Compiler on) |
| `typescript` | `^7.0.2` | field, Entwirren (nueslify: ^6.0.3) |
| `@inlang/paraglide-js` | `^3.2.2` | field, Entwirren |
| `@inlang/plugin-message-format` | `^4.6.2` | field, Entwirren |
| `tailwindcss`, `@tailwindcss/vite` | `^4.3.5` | field, Entwirren |
| `tw-animate-css` | `^1.4.0` | nueslify |
| `shadcn` (CLI, dev) + `@base-ui/react` | `^4.21.5` + `^1.9.0` | nueslify (`components.json` style `base-nova`), field, Entwirren |
| `class-variance-authority`, `clsx`, `tailwind-merge` | `^0.7.1`, `^2.1.1`, `^3.3.1` | nueslify (`cn()` in `src/lib/utils.ts`) |
| `@phosphor-icons/react` | `^2.1.10` | field, Entwirren. Field replaced Lucide with Phosphor (decision 25): bold in buttons, regular in lists. Import from `@phosphor-icons/react/dist/ssr/<Name>` in server-rendered code (Entwirren) |
| `gsap` | `^3.15.1` | Entwirren (`gsap` + `gsap/ScrollTrigger`) |
| `three`, `@types/three` | `^0.187.0` | field, Entwirren |
| `@react-three/fiber` | `^9.8.2` | field, Entwirren |
| `@react-three/drei` | `^10.7.9` | field, Entwirren |
| `@fontsource-variable/*` | `^5.3.x` | nueslify, Hashi (fonts are self-hosted, never Google Fonts) |
| `@biomejs/biome` | `2.6.9` (exact) | field, Entwirren (nueslify 2.5.15, Hashi 2.6.8) |
| `vitest`, `@vitest/coverage-v8` | `^5.1.2` | field, Entwirren |
| `happy-dom` | `^21.0.3` | nueslify (field and Entwirren use `jsdom ^31.0.1`) |
| `@testing-library/react`, `/user-event`, `/jest-dom` | `^16.3.3`, `^14.6.13`, `^7.0.1` | nueslify, field |
| `@playwright/test` | `^1.65.1` | Entwirren |
| `@axe-core/playwright` | `^4.14.0` | nueslify, rhenania |
| `@tanstack/devtools-vite`, `@tanstack/react-devtools`, `@tanstack/react-router-devtools` | `^0.8.5`, `^0.10.13`, `^1.167.2` | nueslify (dev only, lazy-loaded) |
| `@types/node` | major of `.node-version` | |
| `@types/react`, `@types/react-dom` | `^19.3.3`, `^19.3.0` | field, Entwirren |

`pnpm-workspace.yaml` (nueslify) lists the packages allowed to run install scripts:

```yaml
allowBuilds:
  esbuild: true
  lightningcss: true
  '@tailwindcss/oxide': true
```

pnpm holds back freshly published versions (`minimumReleaseAge`). When a version you need is
too new, add it to `minimumReleaseAgeExclude` with the exact version, as nueslify and Inklings
do; do not switch the check off.

Motion and 3D (Entwirren `src/landing/stage-choice.ts`): the R3F scene is a progressive
enhancement. Show a still (image or SVG, server-rendered) and start the canvas only when
`prefers-reduced-motion` is not `reduce`, `navigator.connection.saveData` is off, WebGL runs on
hardware and the device is not weak. The still is what loads first, so the 3D chunk never is the
LCP element (Hashi's home page scored 61 in Lighthouse against 96 on its rules page because its largest element rendered only after the WASM loaded). Lazy-load the canvas and
GSAP plugins. Every CSS animation is cut by the reduced-motion block in nueslify's
`styles.css`.

## Project layout

nueslify's layout, plus Paraglide and the custom server entry from Entwirren:

```
src/
  routes/                file routes; route modules export `Route` (TanStack convention)
    __root.tsx           <html lang dir>, default head, theme boot script, header + footer
    index.tsx
    impressum.tsx
    datenschutz.tsx
    …                    content pages (tours, Kilimanjaro routes, safaris, contact)
  components/            site chrome: site-header.tsx, site-footer.tsx, language-switch.tsx,
                         theme-switch.tsx, not-found.tsx, default-catch-boundary.tsx
    ui/                  shadcn on Base UI (generated, kept close to upstream)
  features/              page sections with their own logic: hero/, scene/ (R3F), tours/,
                         inquiry/, legal/ (legal text as data + the page component)
  lib/                   isomorphic code: utils.ts (cn), theme.ts, locales.ts (native names,
                         og:locale, dir, script font), seo.ts (page head), site.ts (site facts)
  server/                server-only code: robots/sitemap, language redirect, inquiry mail
  paraglide/             generated by Paraglide, git-ignored, Biome-ignored
  router.tsx             getRouter(): router with Paraglide URL rewrite
  start.ts               createStart() with the CSRF middleware for server functions
  server.ts              server entry: crawler files, paraglideMiddleware, handler
  styles.css             Tailwind 4 + theme tokens
messages/{locale}.json   UI strings, one file per locale (English is the source)
project.inlang/settings.json
public/                  favicons, OG images, static images
e2e/                     Playwright specs + helpers.ts
test/                    Vitest setup (setup-ui.ts) and fixtures
docs/                    conventions.md, seo.md, decisions, reference/
```

- Imports use the `#/` subpath alias with explicit extensions (nueslify):
  `"imports": { "#/*": "./src/*" }` in `package.json`, `import { cn } from "#/lib/utils.ts"`.
  `components.json` aliases point to `#/components`, `#/lib/utils`, `#/components/ui`.
- File names kebab-case; components named exports; one component family per file;
  max 300 lines per file and 120 per function (Biome enforces both, nueslify).
- `src/router.tsx` (Entwirren): the router sees paths without the locale prefix and writes
  them with it:

  ```ts
  import { deLocalizeUrl, localizeUrl } from "#/paraglide/runtime.js";

  const localeRewrite = {
    input: ({ url }: { readonly url: URL }) => deLocalizeUrl(url),
    output: ({ url }: { readonly url: URL }) => localizeUrl(url),
  };
  // createRouter({ routeTree, scrollRestoration: true, defaultPreload: "intent",
  //   defaultErrorComponent, defaultNotFoundComponent, rewrite: localeRewrite })
  ```

- `src/server.ts` (Entwirren, reduced):

  ```ts
  import handler from "@tanstack/react-start/server-entry";
  import { paraglideMiddleware } from "#/paraglide/server.js";

  export default {
    fetch(request: Request): Promise<Response> {
      // robots.txt / sitemap.xml first (see SEO patterns), then:
      return paraglideMiddleware(request, () => handler.fetch(request));
    },
  };
  ```

- `src/start.ts` (nueslify and Entwirren, identical idea):

  ```ts
  import { createCsrfMiddleware, createStart } from "@tanstack/react-start";

  export const startInstance = createStart(() => ({
    requestMiddleware: [
      createCsrfMiddleware({ filter: ({ handlerType }) => handlerType === "serverFn" }),
    ],
  }));
  ```

- `vite.config.ts`: nueslify's (see `docs/reference/tooling.md`) with Paraglide first:

  ```ts
  plugins: [
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./src/paraglide",
      strategy: ["url", "baseLocale"],
    }),
    devtools(),
    nitro({ rolldownConfig: { onwarn } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  ```

- `project.inlang/settings.json` (field, Entwirren). Load the message-format plugin from
  `node_modules`, never from a CDN (field's first compile downloaded it from jsDelivr;
  Entwirren rejects remote plugins at build time):

  ```json
  {
    "$schema": "https://inlang.com/schema/project-settings",
    "baseLocale": "en",
    "locales": ["en", "de", "fr", "it", "es", "pt", "nl", "pl", "tr", "ru", "uk", "ar", "hi", "id", "vi", "th", "ja", "ko", "zh", "zh-Hant"],
    "modules": ["./node_modules/@inlang/plugin-message-format/dist/index.js"],
    "plugin.inlang.messageFormat": { "pathPattern": "./messages/{locale}.json" }
  }
  ```

- `vercel.json` (nueslify, Entwirren): `main` deploys production, pull requests get previews.

  ```json
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "framework": "tanstack-start",
    "installCommand": "pnpm install --frozen-lockfile",
    "buildCommand": "pnpm build"
  }
  ```

- `.gitignore`: nueslify's (in `docs/reference/tooling.md`) minus `.data`, plus
  `src/paraglide`, `project.inlang/cache`, `.claude/worktrees/`, `.claude/settings.local.json`,
  `.claude/skills/impeccable/scripts/bin/`.

## Scripts

nueslify's set, with Paraglide compiled first where a tool needs its output (field, Entwirren).
Pick a fixed dev port no other repo uses (nueslify 3210, Hashi and Entwirren 3000, field 1420);
3230 is free.

```json
"scripts": {
  "dev": "vite dev --port 3230 --strictPort --host 127.0.0.1",
  "build": "vite build",
  "start": "node .output/server/index.mjs",
  "preview": "vite preview",
  "i18n": "paraglide-js compile --project ./project.inlang --outdir ./src/paraglide --strategy url baseLocale --silent",
  "typecheck": "pnpm i18n && tsc --noEmit",
  "lint": "pnpm i18n && biome check --error-on-warnings .",
  "lint:fix": "biome check --write .",
  "format": "biome format --write .",
  "test": "pnpm i18n && vitest run",
  "test:watch": "vitest",
  "test:coverage": "pnpm i18n && vitest run --coverage",
  "test:e2e": "playwright test",
  "check": "pnpm typecheck && pnpm lint && pnpm test"
}
```

The CLI `--strategy` must match the Vite plugin's `strategy`. `pnpm check` is what an agent
runs before it says it is done; CI runs the same plus e2e.

## Lint/format/test

**Biome** (nueslify `biome.jsonc`, copied in `docs/reference/tooling.md`): `"preset": "all"`,
every group at `error`, 2-space indent, 100 columns, double quotes, semicolons, trailing commas,
organize imports on, `useSortedClasses` for `cn`/`cva`. CI fails on warnings
(`--error-on-warnings`, field/Hashi/Entwirren). Do not relax a rule or add an ignore to get a
change through; fix the code, or raise it (field and Entwirren AGENTS.md). Changes to
nueslify's file for this repo:

- `files.includes`: drop `!drizzle`; add `!src/paraglide`, `!project.inlang/cache`,
  `!docs/reference`, `!.claude`, keep `!**/routeTree.gen.ts`.
- Remove the `noJsxLiterals: "off"` override. nueslify switched it off because its UI is
  English-only; here every visible string goes through Paraglide, and this rule catches the
  ones that do not.
- Keep the override comments: every rule switched off says why, in one line.
- Keep the overrides for `src/server/**` (Node built-ins), `*.config.ts` (default export),
  `src/routes/**` (file naming), `src/components/ui/**` (shadcn) and tests.
- Biome stays this strict (Noel, 2026-12-08): fix the code instead of adding a rule override or
  a `biome-ignore` comment. The only new overrides allowed follow a precedent in Noel's other
  repos (e.g. `noConsole` off for `scripts/**`, `noProcessEnv` per file for files that must
  read the environment). Errors from `noUncheckedIndexedAccess` are fixed in code too (e.g. the
  checked `item()` helper in `scripts/terrain/indexing.ts`).

**TypeScript** (nueslify `tsconfig.json`, verbatim in `docs/reference/tooling.md`): `strict`
plus `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
`noPropertyAccessFromIndexSignature`, `verbatimModuleSyntax`, `erasableSyntaxOnly`,
`allowImportingTsExtensions`, `noUnusedLocals/Parameters`. No `any`, no casts to get past the
type checker, no non-null assertions outside tests.

**Vitest** (nueslify `vitest.config.ts`): `restoreMocks`, `unstubEnvs`, `unstubGlobals`; v8
coverage over `src/**` without generated files and `components/ui`; two projects:
`unit` (node: `src/lib/**`, `src/server/**`, message checks) and `ui` (happy-dom:
`src/components/**`, `src/features/**`, setup `test/setup-ui.ts` with jest-dom + cleanup).
Tests sit next to the code (`foo.ts` + `foo.test.ts`). Rules (field AGENTS.md): a test must be
able to fail, test behaviour at the lowest layer that proves it, a bug fix comes with a test
that fails without it, no wall-clock time, network or test order.

Tests this site needs, each copied from somewhere:

- Catalogue parity (Hashi `translations_match_english` in `src/lang/mod.rs`): every
  `messages/<locale>.json` has exactly the English keys, with the same `{placeholders}`, and no
  value is empty. Entwirren also fails the Vite build on an incomplete catalogue
  (`requireCompleteCatalog` in `src/build/message-catalog.ts`).
- Titles at most 60 and descriptions at most 160 characters, unique within a locale (Hashi
  `seo::tests::titles_and_descriptions_fit_in_search_results`).
- Theme contrast (field `packages/ui/src/styles/contrast.test.ts`): text pairs meet WCAG AA in
  light and dark, control borders and focus rings 3:1.
- Locale helpers: localized/unlocalized paths, every locale has a native name, an `og:locale`
  and a direction (Hashi `src/lang/mod.rs` tests).

**Playwright** (nueslify `playwright.config.ts`): runs against a production build
(`pnpm build && node .output/server/index.mjs` on `127.0.0.1:<port>`), `forbidOnly` and one
retry in CI, `github` + `html` reporters in CI, traces and screenshots on failure, projects
`desktop` (Desktop Chrome) and `mobile` (Pixel 7). Every page spec ends with
`expectNoA11yViolations(page)` (axe, tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`; helper in
`docs/reference/tooling.md`). For this site also: each locale's home answers 200 with the right
`<html lang dir>`, 21 `hreflang` links and a self canonical; the language switch keeps the
path and query; `/ar` renders `dir="rtl"`; `data-theme` is set before hydration; no request
leaves the origin (fonts, scripts, images).

**Lighthouse** is not in CI in any repo. Hashi runs it by hand (mobile, slow 4G) and records the
dated result in `docs/seo.md`. Do the same before launch and after big visual changes.

**Not used**: lefthook (rhenania only; Biome runs in CI and `pnpm lint:fix`), knip (rhenania
only; add later if dead code piles up), Stryker mutation testing (field, rhenania; too much for
a marketing site).

## CI

`.github/workflows/ci.yml`, nueslify's two jobs with the action versions of the newer repos
(Hashi, field: `checkout@v7`, `pnpm/action-setup@v6`, `setup-node@v7`, `upload-artifact@v7`)
and Node from `.node-version` (Hashi, Entwirren):

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  check:
    name: Lint, types & unit tests
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version-file: .node-version
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm i18n
      - run: pnpm exec biome ci --error-on-warnings .
      - run: pnpm typecheck
      - run: pnpm test:coverage

  e2e:
    name: End-to-end
    runs-on: ubuntu-latest
    needs: check
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/action-setup@v6
      - uses: actions/setup-node@v7
        with:
          node-version-file: .node-version
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm test:e2e
      - uses: actions/upload-artifact@v7
        if: failure()
        with:
          name: playwright-report
          path: playwright-report
          retention-days: 7
```

- `.github/dependabot.yml`: field's (weekly on Monday, npm minor+patch grouped, majors
  separate, GitHub Actions grouped), without the cargo entry. Hashi adds a group that moves
  `tailwindcss`, `@tailwindcss/*` and `tw-animate-css` together; add the same for
  `@tanstack/*` and for `three` + `@react-three/*` + `@types/three`.
- Branch protection on `main`: pull request required, the CI jobs required, no force pushes
  (Entwirren CONTRIBUTING.md). Vercel's own check covers the preview build.
- Workflow comments explain why, in full sentences (Hashi's `ci.yml` is the model).

## UI components (shadcn on Base UI)

Interactive components come from shadcn's `base-nova` style, which builds on Base UI
(`@base-ui/react`), set up as in nueslify:

- `components.json`: style `base-nova`, base colour `neutral`, CSS variables on, icon library
  `phosphor`, aliases `#/components`, `#/components/ui`, `#/lib/utils`. The `shadcn` CLI is a
  dev dependency: `pnpm dlx shadcn add <name>` (or `pnpm exec shadcn add`) copies a component
  into `src/components/ui/`. Biome has an override for that folder (as in nueslify), so the
  generated files stay close to upstream.
- After adding a component, adapt it the same way as the existing ones: import `cn` from
  `#/lib/utils.ts`; Phosphor icons from `@phosphor-icons/react/dist/ssr/<Name>` (server
  rendering); logical classes (`ms-`/`me-`, `start-`/`end-`, `border-s`/`border-e`) so Arabic
  flips; overlays in `bg-foreground/…` instead of `bg-black/…`; tap targets of at least 44 px
  (close buttons are `size-11`); visible labels such as "Close" come in as props so they are
  translated (`closeLabel={m.close()}`).
- Theming: the components use only the semantic colours (`bg-popover`, `bg-primary`,
  `text-muted-foreground`, `border-input`, `ring-ring`, …). Those are mapped in `styles.css` to
  the tokens in `src/styles/tokens.css`, so a design direction re-skins them by changing tokens,
  never the components. `src/styles/contrast.test.ts` checks every text/background pair,
  including popover, accent and destructive.
- `DirectionProvider` in `__root.tsx` tells Base UI the page's direction, so `align="end"` and
  keyboard navigation follow RTL.
- In use: `dialog` (booking sheet: a bottom sheet on phones, centred from `sm`), `sheet` (the
  mobile menu, from the inline end), `select`, `input`, `textarea`, `label`, `button` (booking
  form and calls to action), `accordion` (FAQ, itinerary days; `hiddenUntilFound` keeps closed
  panels in the HTML for crawlers and find-in-page), `popover` (language switch).
- The theme switch stays hand-built: its thumb follows the arrow keys the way they point, also
  in RTL (see "Theme switch"), which Base UI's `Switch` does not do.

## Theme switch (field)

One light/dark switch. No "system" option on screen, no high-contrast mode (field has one;
Maua does not need it).

**How it looks** (`packages/ui/src/components/theme-switch.tsx`, verbatim in
`docs/reference/theme-switch.md`): a small physical toggle. A 64×32 px track (`h-8 w-16`)
inside a 72×50 px touch target (`w-18 h-12.5`). In the track a dimmed sun icon on the left and
a moon icon on the right (Phosphor `SunIcon`/`MoonIcon`, bold, 16 px, 60 % opacity). A raised
26 px thumb (`size-6.5`) sits on the sun side and slides 32 px (`translate-x-8`) to the moon
side in dark mode; inside the thumb the sun rotates out (-90°, fades) and the moon rotates in.
The slide overshoots a little, like a detent: 200 ms, `cubic-bezier(0.34, 1.45, 0.64, 1)`.
While pressed the thumb squashes (`scale-x-115 scale-y-90`). On hover the track border takes
the text colour.
`motion-reduce:transition-none` on every moving part. It is the only element with a shadow in
field's flat theme; its depth lives only in the `--switch-*` tokens (track, thumb, thumb edge,
inset track shadow, contact shadow, radii, duration, easing), set per theme.

**How it works**:

- Markup: `<button type="button" role="switch" aria-checked={dark} aria-label={label}
  title={label} data-state="light|dark">`. "On" means dark; the label is the translated
  "Dark mode".
- Input: click/tap, Space and Enter (native button), ArrowRight goes to dark and ArrowLeft to
  light (and stays there), a drag of at least 16 px (`DRAG_TOGGLE_PX`, half the thumb's travel)
  toggles once; the click that ends a drag does not toggle back. The track is physical (sun
  left) in RTL too, so the arrow keys keep matching what you see.
- Default is the OS (`prefers-color-scheme`), followed live until the visitor clicks
  (field `applyTheme` listens to the media query; Entwirren `applyTheme(pinned, …)`). The switch
  shows what the OS resolves to (field `shownScheme`). The first click pins `light` or `dark`;
  there is no way back to "system" except clearing storage (as in field and Entwirren).
- Persistence: `localStorage["maua-theme"]` = `"light" | "dark"`, written only when the visitor
  clicks (key pattern `<project>-theme`: `nueslify-theme`, `harness-theme`). Every storage
  access in `try/catch`; blocked storage means the pin lasts for the page only (Entwirren
  `storePinnedMode`). Unknown values mean "follow the OS".
- No flash: a head script sets `data-theme` on `<html>` before first paint (Entwirren
  `themeBootScript`, put in the root route's `head().scripts`; nueslify does the same with
  TanStack's `<ScriptOnce>`). `<html suppressHydrationWarning>`. The React state starts
  `undefined` and reads storage in an effect, so server and client render the same; until then
  render the switch from `document.documentElement.dataset.theme`.
- CSS (field `globals.css`): light tokens on `:root` with `color-scheme: light`, dark tokens on
  `[data-theme="dark"]` with `color-scheme: dark`, Tailwind's dark variant bound to the
  attribute:

  ```css
  @custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
  ```

  All colours are tokens (`--background`, `--foreground`, `--primary`, …, oklch), mapped in
  `@theme inline` to Tailwind colours as nueslify's `styles.css` does. Components use only
  tokens; no raw colours in feature code (field AGENTS.md).
- Head (Entwirren `__root.tsx`): `<meta name="color-scheme" content="light dark">` and two
  `<meta name="theme-color" media="(prefers-color-scheme: light|dark)">`.
- Privacy: the stored mode is a strictly necessary local-storage entry (§ 25 Abs. 2 Nr. 2
  TDDDG); name it in the Datenschutz (Entwirren's text in `docs/reference/datenschutz.md`).
- Placement: in the header next to the language button (Hashi's order: language, then theme).
  field shows it in its top bar; Hashi moves day/night into a settings menu on phones for lack
  of room. Keep it in the header at every width.

## Language switch (Hashi)

Hashi's picker (`src/components/layout/language.rs`, verbatim in
`docs/reference/language-switch.md`), ported to React. Behaviour to keep exactly:

**Trigger.** A button in the sticky header. Globe icon (Lucide's globe as inline SVG in Hashi;
Phosphor `GlobeIcon` here) plus the current language code in uppercase (`EN`, `DE`, …;
Simplified Chinese shows `简`, Traditional `繁`). Below `sm` only the icon. 44 px square below
`lg`, 40 px from `lg` (`h-11 min-w-11 lg:h-10 lg:min-w-10`), `rounded-lg border bg-card px-2
text-xs font-bold uppercase`, lifts 2 px on hover, `ring-2 ring-primary` while open.
`aria-haspopup`, `aria-expanded`, `aria-label` and tooltip = translated "Language".
Maua: the button is Base UI's `Popover.Trigger` (`aria-haspopup="dialog"`), the panel its
`Popover.Popup` (see "UI components" below).

**Panel.** On phones a fixed panel across the screen right under the header (`fixed inset-x-3
top-[calc(4.25rem+var(--safe-top))]`), because the button is not at the screen edge. From `sm` a
dropdown under the button, aligned to the inline end (`sm:absolute sm:end-0 sm:top-full sm:mt-2
sm:w-[26rem]`, logical so it flips in RTL). Maua: Base UI positions the popover under the
button with `align="end"` (flipped in Arabic by the `DirectionProvider` in `__root.tsx`); on
phones it is `calc(100vw - 1.5rem)` wide with a 12 px collision padding, which gives the same
full-width panel under the header. `rounded-xl border bg-card p-2 shadow-2xl`, fades
and zooms in from 95 %. A small muted heading (Hashi: `言語 · Language` in its pixel font;
here the translated word for "Language"; whether to add Swahili "Lugha" is a design decision).

**List.** A `<ul>` in two columns (`grid grid-cols-2 gap-1`), scrolling inside
`max-h-[min(70vh,28rem)]`. All 20 languages always shown, in the fixed order of the locales
list below (not alphabetical, not "current first"). Each entry is a link, `min-h-10 rounded-lg
px-3 py-2 text-sm`, native name on the start side (truncated), code on the end side (11 px,
uppercase, 70 % opacity). Current language: `bg-primary text-primary-foreground` and
`aria-current="true"`; others `hover:bg-secondary`. Each link has `lang` and `hreflang` set to
its locale, so screen readers pronounce the name in its own language.

No flags (languages are not countries), no search field, no arrow-key navigation inside the
list (Tab moves through the links). The only hint about the browser's language is
the small suggestion note described below; it never moves the visitor by itself.

**Behaviour.**

- The entries are real links (`<a href>`) to the same page in that language, query string
  kept: `localizeHref(currentPath, { locale })` plus `location.search`. They work before
  hydration and crawlers follow them (Hashi's reason). Clicking sets the locale and closes the
  panel.
- Closes on a pointer-down outside the panel and on Escape; Escape returns focus to the button
  (Hashi `use_dismiss`; in Maua Base UI's popover does both).
- The URL is the source of truth for the page's language: English has no prefix (`/`,
  `/kilimanjaro`), every other language has its code (`/de`, `/de/kilimanjaro`,
  `/zh-Hant/kilimanjaro`). `/en/...` redirects 301 to the unprefixed path.
- Remembering the choice and first visits (decided in #11, following Google's
  [guidance on locale-adaptive pages](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages)
  and [managing multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)):
  - **No redirect by `Accept-Language` or IP.** Googlebot crawls without `Accept-Language`
    and mostly from the US; redirecting by the browser's language hides pages from it and
    from anyone who opened a link on purpose. Every URL answers with its own language.
  - **The cookie still redirects.** `maua-locale` (one year) is set only when the visitor
    picks a language: in the switch, or in the suggestion note below. A document request to
    an unprefixed page that comes from outside the site goes to that language
    (`src/server/locale-redirect.ts`, and the cookie route in `src/build/vercel-routes.ts`),
    `private, no-store`, `Vary: Cookie, Sec-Fetch-Site, Referer`. Crawlers send no cookie.
  - **Suggestion note.** `src/features/language-suggestion/`. When no language has been
    picked (no cookie) and the first of `navigator.languages` that we have differs from the
    page's language, a note at the bottom of the screen offers the same page in that
    language, written in it ("Diese Seite gibt es auch auf Deutsch. Auf Deutsch wechseln").
    It is decided after the `load` event and an idle callback and its code is a separate
    chunk, so it never competes with the LCP; it is `position: fixed`, so nothing moves. The
    link sets the cookie and goes; the close button sets the cookie to the page's language,
    so the note does not come back. It is an `<aside>` labelled by its text, with a 44 px
    close button, and takes no focus.
- RTL: Arabic is the only RTL locale. `<html lang={locale} dir={locale === "ar" ? "rtl" :
  "ltr"}>` in `__root.tsx` (Hashi sets `<html lang dir>` for every page). Use logical
  utilities only (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`, `text-start`); mirror directional
  icons with `rtl:-scale-x-100` (Hashi `src/pages/play/actions.rs`); flip horizontal GSAP
  offsets by the direction; do not mirror the 3D scene, photos or the theme switch.
- Fonts per script (Hashi `src/lang/mod.rs` `script_font` and `style/tailwind.css`): one Latin
  font for everything it covers, plus a self-hosted stylesheet per script, linked only on pages
  of that language, and an `html[lang="…"]` rule that puts that font first in the stack. Hashi
  needs extra fonts for `ko`, `zh`, `zh-Hant`, `ar`, `hi`, `th`, `vi`; its Latin font covered
  Japanese and Cyrillic. Check what Maua's font covers; most Latin fonts also need `ja`, and some
  `ru`/`uk`.

## Locales list

The 20 locales of Hashi (`/home/huibers/repos/Hashiwokakero/locales`, order from
`i18n/build.rs` `LOCALES`). BCP 47 tags, also the URL prefix. English is the base locale and the
source of every string.

| # | Code | Native name | `og:locale` | Dir | Extra font in Hashi | "Language" | Legal notice / Privacy (Hashi labels) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `en` | English | `en_US` | ltr | | Language | Legal notice / Privacy |
| 2 | `de` | Deutsch | `de_DE` | ltr | | Sprache | Impressum / Datenschutz |
| 3 | `fr` | Français | `fr_FR` | ltr | | Langue | Mentions légales / Confidentialité |
| 4 | `it` | Italiano | `it_IT` | ltr | | Lingua | Note legali / Privacy |
| 5 | `es` | Español | `es_ES` | ltr | | Idioma | Aviso legal / Privacidad |
| 6 | `pt` | Português | `pt_BR` | ltr | | Idioma | Aviso legal / Privacidade |
| 7 | `nl` | Nederlands | `nl_NL` | ltr | | Taal | Colofon / Privacy |
| 8 | `pl` | Polski | `pl_PL` | ltr | | Język | Nota prawna / Prywatność |
| 9 | `tr` | Türkçe | `tr_TR` | ltr | | Dil | Künye / Gizlilik |
| 10 | `ru` | Русский | `ru_RU` | ltr | | Язык | Выходные данные / Конфиденциальность |
| 11 | `uk` | Українська | `uk_UA` | ltr | | Мова | Вихідні дані / Конфіденційність |
| 12 | `ar` | العربية | `ar_AR` | **rtl** | Noto Sans Arabic | اللغة | بيانات قانونية / الخصوصية |
| 13 | `hi` | हिन्दी | `hi_IN` | ltr | Noto Sans Devanagari | भाषा | कानूनी सूचना / गोपनीयता |
| 14 | `id` | Bahasa Indonesia | `id_ID` | ltr | | Bahasa | Info legal / Privasi |
| 15 | `vi` | Tiếng Việt | `vi_VN` | ltr | Be Vietnam Pro | Ngôn ngữ | Thông tin pháp lý / Quyền riêng tư |
| 16 | `th` | ไทย | `th_TH` | ltr | Noto Sans Thai | ภาษา | ข้อมูลทางกฎหมาย / ความเป็นส่วนตัว |
| 17 | `ja` | 日本語 | `ja_JP` | ltr | (Murecho covered it) | 言語 | 運営者情報 / プライバシー |
| 18 | `ko` | 한국어 | `ko_KR` | ltr | Noto Sans KR | 언어 | 법적 고지 / 개인정보 처리방침 |
| 19 | `zh` | 简体中文 | `zh_CN` | ltr | Noto Sans SC | 语言 | 法律声明 / 隐私政策 |
| 20 | `zh-Hant` | 繁體中文 | `zh_TW` | ltr | Noto Sans TC | 語言 | 法律聲明 / 隱私權政策 |

Hashi's "English version" label (shown above the English legal text) in each language is in
`/home/huibers/repos/Hashiwokakero/locales/<code>/common.json` under `legal.english`; copy it
from there with the two labels above.

Swahili (`sw`) is not in the list. For a Tanzanian operator that is worth asking about
(decision); adding it later is one more `messages/sw.json` and one row here.

## Legal pages

**What Hashi does.**

- Routes `/impressum` and `/datenschutz`, German slugs in every language: `/de/impressum`,
  `/ja/datenschutz` (also `/regeln` and `/kontakt`, which Maua does not need).
- The page title is translated in all 20 languages (`common.legal.imprint`,
  `common.legal.privacy`). The legal text exists only in German and English: German first,
  in a block with `lang="de"` (binding), a separator, then the translated label "English
  version" and the English text in a block with `lang="en"`. Every language shows both.
- The text is data in code (`const IMPRESSUM_DE: &[(heading, &[paragraph])]`), not in the
  translation files. A small renderer turns email addresses into `mailto:` links and paths
  into links in the current language.
- Footer on every page (`src/components/layout/footer.rs`): one row of links separated by a
  middle dot (`<span aria-hidden="true">·</span>`), each
  `underline decoration-primary/50 underline-offset-4 hover:text-foreground`: …, Impressum,
  Datenschutz, community rules, Feedback & Kontakt. Links go through `use_localized(path)`, so
  they stay in the current language.
- SEO: the legal pages have a canonical and hreflang like every page but are not in the
  sitemap (Entwirren lists them in its sitemap; either is fine, keep Hashi's).

**For Maua.**

- Same routes and slugs, same footer row (Impressum · Datenschutz, plus the contact link the
  site gets). Footer labels from the locales table above.
- Legal text in `src/features/legal/` as typed data (`readonly Section[]` with `heading` and
  `paragraphs`), German and English, rendered like Hashi. Not in Paraglide, so the catalogue
  stays complete for all 20 locales. Page chrome (title, "English version", "Last updated")
  through Paraglide.
- German uses "Sie" (Entwirren), not Hashi's "du": these are customers of a tour company.
- No cookie banner: nothing is stored without a click, and what is stored is strictly
  necessary (theme pin, language cookie). Adding analytics, embedded maps, videos or review
  widgets changes that; do not add any without a decision.
- Starting text: `docs/reference/impressum.md` and `docs/reference/datenschutz.md`. They mark
  what is Hashi-specific (Fly.io, Turso, accounts, game features, GitHub issues, share buttons,
  `hashi@huibers.io`, `/kontakt`) and carry Entwirren's Vercel hosting, browser-storage and
  contact-form text to replace it with.
- Who the provider is (Noel personally, as on Hashi and Entwirren, or Maua Adventures as a
  Tanzanian company) is the first legal decision; the Impressum depends on it. The contact
  address follows Noel's `<project>@huibers.io` pattern (`hashi@`, `entwirren@`) unless the
  owner decides otherwise.

## SEO patterns

From Hashi (`src/seo.rs`, `docs/seo.md`) and Entwirren (`src/site/page-head.ts`,
`src/site/crawler-files.ts`); code in `docs/reference/seo.md`.

- **One URL per page and language.** English unprefixed, others `/<code>/…`. No trailing
  slash (`/de/` and `/kilimanjaro/` redirect 301 to `/de`, `/kilimanjaro`), `/en/…` redirects
  301 to the unprefixed URL (Hashi's audit fixed both).
- **Head per page** through `pageSeo(path, graph?, overrides?)` in `src/lib/seo.ts`, used in
  every route's `head()`: title, description, canonical (self, absolute), `alternate` for all
  20 locales plus `x-default` (the English URL), `og:type`, `og:site_name`, `og:title`,
  `og:description`, `og:url`, `og:locale`, `og:image` 1200×630 with type, size and alt,
  `twitter:card summary_large_image`. All absolute URLs from `siteOrigin` in
  `src/lib/site.ts`. No `og:locale:alternate`: the router keeps one meta per property, and the
  hreflang links already carry the same information.
- **Titles and descriptions** live in the content layer, `src/content/locales/<locale>/seo.json`,
  keyed by the English path, not in Paraglide: a Paraglide message carries all 20 languages
  into every chunk that uses it, which would add 20 to 30 KB to every page. Each locale's file
  is its own chunk. At most 60 characters for the title (with " · Maua Adventures" added only
  where it fits) and 50 to 155 for the description, unique within the site, checked by
  `src/lib/seo.test.ts` and `e2e/seo.spec.ts`.
- **Structured data** as one JSON-LD `@graph` per page in a `<script type="application/ld+json">`,
  `<` escaped (`scriptJson`): `TravelAgency` and `WebSite` on every page (only facts from
  `content/data/company.json`), `BreadcrumbList` below the first level, `TouristTrip` with an
  `AggregateOffer` and the day-by-day itinerary on every route and tour, `FAQPage` on the FAQ,
  `ItemList` on the overviews (`src/lib/structured-data.ts`, `src/lib/trip-graph.ts`).
- **robots.txt, sitemap.xml and social images** are files written at build time by the Vite
  plugin in `scripts/seo/vite-plugin.ts` from the same page list as the prerender, so they
  cannot drift and cost nothing at runtime. `robots.txt` allows everything and names the
  sitemap; the sitemap has every listed page in every language with `xhtml:link` alternates
  and `lastmod` (the date of the last commit that touched `src/content` or `messages`).
  Impressum and Datenschutz are not listed (they stay indexable).
- **Social images** are one 1200×630 JPEG per page (`/og/<path>.jpg`, 40 to 75 KB): the page's
  own photo with the route or tour name and its days, rendered with satori and sharp. The text
  is English in every language, so there is one image per page, not 20.
- **Design previews** (`/kanga/…`, `/survey/…`, `/summit-night/…`, with or without a locale)
  are noindex with the canonical and alternates of the plain page, are not in the sitemap and
  are not blocked in robots.txt (noindex only works on pages crawlers may fetch).
  The design slugs and path helpers (`designPathPattern`, `splitDesign()`) are in
  `src/lib/design.ts`. `/designs/*` and
  `/lab/*` are noindex too, by meta and by an `X-Robots-Tag` header on Vercel.
- **noindex** on the 404 page (and any thank-you page); they have no canonical (Hashi).
- **Moved pages.** The site replaces mauaadventures.com: list every old URL with its new one
  and answer 301 with the query kept, in one table (Hashi `seo::MOVED_PAGES`), with a test.
- **Owner checklist** in `docs/seo.md` like Hashi's: Search Console domain property, submit the
  sitemap, request indexing for the home page in a few languages, Bing via "Import from Google
  Search Console", optional IndexNow (Hashi `scripts/indexnow.ts` + workflow), and the dated
  Lighthouse/audit results.

## Commit/PR style

From `git log` in Hashi, field, Entwirren, own-tv and nueslify's recent history:

- Subject: plain English, imperative, sentence case, no type prefix, no trailing period. It
  says what changes, concretely, and may be long. Examples:
  - `Stop backwards bridge steps at zero instead of wrapping to two` (Hashi)
  - `Give the browser shards 30 minutes, Sunday's Oni ran past 20 and cancelled the deploy` (Hashi)
  - `Add a winter look from the first of December to the sixth of January, with a switch in the settings` (Hashi)
  - `Keep findings, fault runs, audit and quick find usable when one record is in conflict or incomplete (#322)` (field)
  - `Store chat threads per user and changeover (#50, part 1) (#459)` (Entwirren)
- Body when the reason is not obvious: why, in full sentences.
- **No AI attribution anywhere**: no `Co-Authored-By` trailer, no "Generated with" line, in
  commits and PR text (Noel's global rule, field and Entwirren AGENTS.md).
- One branch and one pull request per issue, against `main`; never push to `main`. Branch
  names `<type>/<issue>-<slug>`: `feat/12-language-switch`, `fix/30-rtl-header`,
  `ci/…`, `docs/…` (Hashi `feat/winter-theme`, `ci/retry-downloads`; rhenania
  `fix/250-small-bugs`).
- Squash merge; the PR title becomes the commit subject with ` (#PR)` appended, so write the
  title in the commit style above. Say which issue: `(#50, part 1)` in the title when a PR is
  part of an issue (Entwirren).
- Agents do not merge their own pull requests; the owner (or the coordinating agent) merges
  when CI is green (field).
- Decisions an agent made go in the PR body under a "Decisions" heading, not into code
  comments (field).
- PR template `.github/pull_request_template.md` (Entwirren, trimmed):

  ```markdown
  ## What changed and why

  ## Linked issue

  Use `Closes #<issue>` when the pull request completes the issue and `Part of #<issue>` otherwise.

  ## Verification

  List the commands you ran and their results.

  ## Decisions

  ## Checklist

  - [ ] Ran `pnpm check` and, for UI changes, `pnpm test:e2e`.
  - [ ] Checked the change in light and dark, at phone width, in one RTL locale (`/ar`).
  - [ ] Ran `deslop` on the diff and `humanizer` on new copy and docs.
  ```

- Issues: Entwirren's `.github/ISSUE_TEMPLATE/task.yml` fields (Goal, Scope, Acceptance
  criteria, Open owner decisions, References), `blank_issues_enabled: false`. Owner decisions
  are recorded in the issue as a dated "Owner decision" comment before work starts.
- Conventional commits, release-please and the PR-title check are rhenania/Inklings only; not
  used here.

## Docs/README style

- README (nueslify; Hashi and own-tv are the same shape): `# Name`, one or two sentences on
  what it is, then `## Features` (bullets with a bold lead-in), `## Stack` (two-column table),
  `## Getting started` (requirements, then a `sh` block: `pnpm install`, `pnpm dev # http://127.0.0.1:3230`),
  `## Scripts` (table: command, what it does), `## Project structure` (tree with a comment per
  folder), `## Deployment (Vercel)` (numbered steps), `## License`. Longer topics go to
  `docs/<topic>.md` and the README links them in a sentence.
- Docs are reference, not diaries: current state, the reason behind it, file paths. Dated
  audits and decisions say their date (Hashi `docs/seo.md`, field `docs/decisions.md` as a
  numbered table).
- Prose: short declarative sentences, concrete nouns, no marketing words, no filler. Run the
  `humanizer` skill on docs, PR text, commit messages and UI copy (Entwirren quality gates).
- Code comments explain why, not what (Hashi and nueslify: every disabled lint rule, every odd
  constant). Exported functions and components get a one-line doc comment. No narrating
  comments inside function bodies (Entwirren, `deslop`).
- License: nueslify is GPL-3.0-only, Hashi and rhenania MIT, field and Entwirren proprietary.
  This is a client's site in a public repo, so it is a decision: code under MIT with the
  content, photos and brand excluded is the usual split.

## AGENTS.md/CLAUDE.md pattern

field, Entwirren and Inklings use the same pair: all rules in `AGENTS.md`, and `CLAUDE.md`
contains one line, `@AGENTS.md`, so Claude Code and Codex read the same file. (rhenania's and
Inklings' AGENTS.md only hold the block `next dev` writes; ignore those.)

Structure, from field's and Entwirren's (keep it under ~150 lines; details live in `docs/`):

```markdown
# Rules for agents working on Maua Adventures

One paragraph: what the site is, who it is for, the stack.

## Where things are
Table: docs/conventions.md, docs/seo.md, docs/decisions.md, docs/reference/.

## How work flows
Issue → owner decision recorded in the issue → branch → PR → CI → owner merges.
Agents stay inside the files their brief names and start no further agents.

## Git and pull requests
main is protected; one branch + PR per issue; no AI attribution; do not merge your own PR;
decisions go in the PR body under "Decisions"; add libraries at their latest version and
ask before adding one not in docs/conventions.md.

## Code
Strict Biome and TypeScript stay strict; fix the code, do not add ignores. `#/` imports.
Theme tokens only, no raw colours. Every visible string through Paraglide (English source,
all 20 locales). Logical CSS properties only (RTL). Self-host every asset; nothing loads
from another origin.

## Frontend
Header: logo, nav, language button, theme switch. Touch targets ≥ 44 px. Works from 320 px.
3D and GSAP are progressive: still first, reduced motion respected.

## Tests
A test must be able to fail; behaviour at the lowest layer; bug fix + failing test.

## Before you finish: remove slop
(field's list, verbatim) and run the `deslop` skill on the diff.

## Checks that must pass
pnpm check && pnpm build && pnpm test:e2e
```

Rules about Noel's running processes (field: "do not start or kill `field-app`, do not use
port 1420") are worth repeating for this repo's dev port once he keeps a dev server open.

### Agent skills

Project skills live in `.claude/skills/<name>/SKILL.md` and are committed (field commits
`localize-ui` and `vehicle-3d-model`; ignore only `.claude/worktrees/` and
`.claude/settings.local.json`). Entwirren keeps its skills out of Git; that was its choice for
a proprietary repo with Codex next to Claude, not a rule to copy.

- **impeccable** (`/home/huibers/repos/ai-simulation-harness/.claude/skills/impeccable`,
  v4.10.0, Apache-2.0, 2.4 MB). A design skill: design, critique, audit, polish and animate a
  frontend. Sub-commands: `shape`, `init` (writes `PRODUCT.md`), `document`/`extract` (write
  `DESIGN.md`), `critique`, `audit` (a11y, performance, responsive), `polish`, `bolder`,
  `quieter`, `distill`, `harden` (errors, i18n, edge cases), `animate`, `typeset`, `layout`,
  `colorize`, `delight`, `overdrive`, `adapt`, `clarify`, `onboard`, `optimize`, `live`,
  `generate`. It runs `scripts/impeccable context` once per session to load `PRODUCT.md` and
  `DESIGN.md`, and `scripts/impeccable shot <page>` to screenshot a page. The launcher runs a
  self-contained binary (no Node) that it downloads once and checks against
  `scripts/engine-checksums.txt`; the binary in `scripts/bin/` must stay out of Git. It sorts
  surfaces into modes: the marketing pages are **Persuade**, the legal pages **Read**.
  To reuse: copy the folder without `scripts/bin/`, add `.claude/skills/impeccable/scripts/bin/`
  to `.gitignore`, exclude `.claude` from Biome (it ships `.js` files), then run `impeccable
  init` with the owner to write `PRODUCT.md` (the tour operator, its visitors, the brand) before
  any design work. Entwirren lists it as a quality gate: "`impeccable` skill and detector for UI
  files".
- **localize-ui** (`/home/huibers/repos/field/.claude/skills/localize-ui/SKILL.md`). Field's
  rules for writing UI strings in German, English and Hungarian: read the glossary first, write
  the source language, then the others; check every placeholder against what it can contain;
  never build sentences from translated fragments or attach suffixes to unknown values; use
  Paraglide variants for real grammatical alternatives (plurals); sentence case, no full stop
  on buttons; format numbers and dates through one module, never inside messages; check
  fixed-width slots before making a label longer; run the checks; and report honestly that
  tests do not prove fluency. Reuse the structure for a Maua skill: English source, 19 targets,
  a glossary of terms that stay untranslated (route names such as Machame, Marangu, Lemosho;
  park names; "Uhuru Peak"), the register per language (Sie, vous, usted, …), RTL notes for
  Arabic, prices through `Intl.NumberFormat` (currency decision), and length checks for the
  header and buttons in the longest languages (German, Russian, Vietnamese).
- **deslop** and **humanizer** are installed for Noel's user, not in the repo. field's AGENTS.md
  ("Before you finish: remove slop") and Entwirren's quality gates require both.

## Things NOT to copy

- **nueslify**: Drizzle, Turso, Better Auth, the AI SDK, S3 storage, the Vercel cron, the PWA
  service worker and offline page, TanStack Query/Form/Store (a static marketing site needs
  none of them until a feature does), the `.dark` class theme with dark as default, Lucide icons,
  `noJsxLiterals: "off"`, the English-only UI.
- **Hashi**: Rust, Leptos, WASM, Docker, Caddy, Fly.io (`fly.toml`), the Tauri apps and store
  badges, the `leptos_i18n` cookie workaround in `app.rs`, `HASHI_LOCALES` (a Rust build-time
  hack), the Japanese pixel style (kanji eyebrows like `奥付 · okuzuke`, pixel font), the game
  sections of the Datenschutz, the Docker-based visual snapshot setup.
- **field**: Tauri, Rust, the Turborepo monorepo and `packages/ui` split (one app here), hash
  history, the Zustand preferences store (one `localStorage` key is enough), the high-contrast
  theme, field's purple "Blueprint" look and zero radii, Stryker, cargo-deny, SBOM and licence
  scripts, the Hungarian style rules, tablet size limits (1024×768).
- **Entwirren**: the sign-in gate, Keycloak, the chat and harness API, the CSP nonce machinery
  (add a CSP later on its own issue), tag-based releases with `VERSION` and Vercel's `main`
  deploys switched off, the proprietary licence, the Codex/Claude split, a committed graphify graph (it stays local and ignored here), skills kept
  out of Git, exact version pins.
- **rhenania and Inklings**: Next.js and its generated AGENTS.md block, conventional commits,
  release-please, the PR-title workflow, lefthook, knip, multi-tenant database scripts.
- **own-tv**: nothing specific; its README and SECURITY.md are the same plain style.

## Open decisions for the owner

1. Who is the provider in the Impressum and the controller in the Datenschutz: Noel or Maua
   Adventures (company data in Tanzania)?
2. The contact address (e.g. `maua@huibers.io` by Noel's pattern, or Maua's own) and whether
   the site has an inquiry form (Entwirren's form text) or only email/WhatsApp links.
3. Licence of the code; content and photos stay Maua's.
4. English as base locale without prefix, and whether Swahili joins the 20.
5. Language cookie lifetime: session (Hashi) or one year after a switch (Entwirren).
6. Server-rendered on Vercel functions (nueslify, Entwirren) or prerendered static pages with
   only the language redirect on the server.
7. Node 24 or 26 (match the Vercel project).
8. Whether to commit the impeccable skill to this public repo.

### Decisions taken (2026-12-08, while Noel is offline; revisit on return)

1. Impressum and Datenschutz name Noel for now, copied from Hashiwokakero.
2. Enquiries go to Maua's own email and WhatsApp from `content/data/company.json`. The booking button opens a prefilled WhatsApp message or email for the chosen route and date; no form data touches our server, which keeps the privacy text short.
3. Code under MIT. Text and photos stay Maua's.
4. English is the base locale without prefix. Hashi's 20 locales; Swahili is a candidate for later.
5. Language cookie: one year after an explicit switch.
6. Pages are prerendered; only the locale redirect runs on the server.
7. Node 24.
8. impeccable is committed under `.claude/skills/`, its `scripts/bin/` is gitignored.
