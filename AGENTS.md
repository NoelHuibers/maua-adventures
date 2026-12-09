# Rules for agents working on Maua Adventures

The new website of Maua Adventures, a locally owned tour operator in Moshi, Tanzania:
Kilimanjaro climbs, Mount Meru and Ol Doinyo Lengai treks, safaris, day trips and Zanzibar.
Its visitors are travellers planning a climb or a safari, in 20 languages. The site is
TanStack Start (React 19, Vite, Tailwind 4) with Paraglide JS for the languages, GSAP and
React Three Fiber for motion and 3D, prerendered and hosted on Vercel. `CLAUDE.md` points
here.

## Where things are

| Read this               | For                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `docs/conventions.md`   | How the repository is set up, where every rule comes from, the decisions taken                                     |
| `docs/reference/`       | Verbatim code and text from Noel's other repositories (theme switch, language switch, SEO, legal texts)            |
| `content/`              | The scraped text, data and image index of the old site. Read it, never edit it                                     |
| `src/styles/tokens.css` | Every colour, radius and font. A design direction replaces this file                                               |
| `graphify-out/`         | Local knowledge graph of the repo (not in Git). Ask it with `/graphify query`; rebuild with `/graphify . --update` |

## How work flows

Issue → owner decision recorded in the issue as a dated "Owner decision" comment → branch →
pull request → CI → merge. An agent stays inside the files its brief names and starts no
further agents. `docs/design/`, `scripts/terrain/` and `public/terrain/` belong to the design
work; leave them alone unless your brief is about them.

## Git and pull requests

- `main` is protected. Never push to it. One branch and one pull request per issue, named
  `<type>/<issue>-<slug>` (`feat/4-i18n`, `fix/30-rtl-header`).
- Commit subjects are plain English in the imperative, without a type prefix. Pull request
  titles follow the same style; squash merges turn them into the commit subject.
- No AI attribution anywhere: no `Co-Authored-By` trailers, no "Generated with" lines.
- Do not merge your own pull request unless the brief says so.
- Decisions you made go in the pull request body under "Decisions", not into code comments.
- Add libraries at their latest version. Ask before adding one that `docs/conventions.md`
  does not list.

## Code

- Biome runs every rule at error and TypeScript is strict. Fix the code; do not relax a rule
  or add an ignore to get a change through. If a rule blocks correct code, say so.
- Imports use the `#/` alias with explicit extensions: `import { cn } from "#/lib/utils.ts"`.
- File names are kebab-case, components are named exports, at most 300 lines per file and
  120 per function.
- Colours, radii and fonts come from the tokens only (`bg-background`, `text-foreground`,
  `border-border`, …). No raw colours in components.
- Every visible string goes through Paraglide (`m.key()`), with the English source and all
  19 other locales in the same change. Biome's `noJsxLiterals` catches the ones that do not.
  Follow `.claude/skills/localize-ui/SKILL.md`.
- Logical CSS only (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`, `text-start`), so Arabic
  mirrors. Mirror directional icons with `rtl:-scale-x-100`; never mirror photos, the 3D
  scene or the theme switch.
- Self-host every asset. Nothing loads from another origin: no Google Fonts, no CDNs, no
  embeds, no analytics. Adding a third party changes the Datenschutz and needs a decision.
- Generated files (`src/routeTree.gen.ts`, `src/paraglide/`) are never edited by hand.

## Frontend

- Header: logo, navigation, language button, theme switch, in that order, at every width.
- Touch targets are at least 44 px. Layouts work from 360 px wide with no horizontal scroll.
- 3D and GSAP are progressive: a still image renders first, the canvas starts only when
  motion is allowed and the device can take it, and `prefers-reduced-motion` is respected.
- Use the `impeccable` skill for design work and audits. Marketing pages are its Persuade
  mode, the legal pages Read.

## Tests

- A test must be able to fail. Test behaviour at the lowest layer that proves it. A bug fix
  comes with a test that fails without it.
- No wall-clock time, network or test order in unit tests.
- Unit tests sit next to the code (`foo.ts` + `foo.test.ts`). Playwright specs in `e2e/` end
  with `expectNoA11yViolations(page)`.

## Before you finish: remove slop

Go through your diff against the base branch, including uncommitted changes, and remove:

- comments that are unnecessary or inconsistent with the surrounding file
- defensive checks and try/catch blocks that are abnormal for a trusted code path
- casts that only bypass the type system
- deep nesting that early returns would flatten
- anything else that is inconsistent with the file and the code around it

Keep behaviour unchanged unless you are fixing a clear bug. Rerun the checks afterwards. Use
the `deslop` skill on code and `humanizer` on docs, UI copy and pull request text if your
harness has them.

## Checks that must pass

```sh
pnpm check && pnpm build && pnpm test:e2e
```

The dev server runs on port 3230 (`pnpm dev`) and the e2e server on 3231.
