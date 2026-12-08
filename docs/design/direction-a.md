# Direction A: Kanga

**The home page is a printed cloth. Its border is a pattern of small Kibos and flowers, its central field is the mountain printed in indigo halftone, and its saying is the climbers' rule: *Pole pole ndio mwendo*, slowly, slowly is the way.**

Comp: [`comps/direction-a.html`](comps/direction-a.html) (open from the file system; needs network for fonts, GSAP and three).
Screenshots: `comps/shots/direction-a-*.png` (desktop 1440×900 and mobile 390×844, hero, routes mid-draw, dark).

## 1. Name and idea

**Kanga.** A kanga is the printed cotton cloth worn and given all over Tanzania. Every kanga has the same three parts: a *pindo* (border) that repeats a small motif all the way round, a *mji* (central field) with one large motif, and a *jina* (name), a Swahili saying printed in a strip across the field. The site uses that structure as its layout grid: each major section is one cloth, the border holds the navigation and the section's name, the field holds the mountain, and the jina holds the headline.

## 2. Why it fits Maua

- Maua is a Tanzanian company in Moshi, owned by a former porter (`docs/design/PRODUCT.md`). A world taken from an everyday Tanzanian object says "local operator" without a single flag, mask or safari-sunset cliché, and a reseller in Nairobi or London cannot wear it convincingly.
- The phrase every Kilimanjaro climber hears from their guide is *pole pole*. Putting it in the jina strip makes the first line of the site the first lesson of the climb, in Swahili with its English translation beside it.
- *Maua* means flower. The flower is in the border unit and the corners, once, as a print motif; it is never a logo pun.
- The photos we have are documentary snapshots (`docs/design/PRODUCT.md`): good people, harsh light, no clean shot of Kibo. Kanga does not need a hero photograph. The mountain is drawn from the real terrain data in the cloth's own technique (two-ink halftone), and the photos appear later as framed prints on the cloth, where snapshot quality reads as honest.
- A drenched turmeric page is the opposite of the category's dusk-orange summit photo with white text. It is memorable on a phone in a hotel lobby, and it survives bad photos.

## 3. Direction contract

- **THESIS:** The page is a kanga: border, field and saying. It refuses the category default of a full-bleed summit photo with a headline and three route cards; the mountain is printed, not photographed.
- **OWN-WORLD:** Turmeric cloth printed in indigo, with cloth-white strips for reading and a single red reserved for the route being shown and the action. Borders repeat a Kibo-and-flower unit in whole units only. Display type is wide, heavy capitals like a printed saying (Unbounded); reading type is a plain humanist sans (Onest). Corners square, rules double, no shadows except the theme switch.
- **STORY:** The visitor learns that Maua is a Moshi company whose guides started as porters, sees all seven routes drawn on the real mountain one after another, picks one, sees its camps, length options and price range, and sends a prefilled WhatsApp message.
- **FIRST VIEWPORT:** Full-height cloth. Header plates set into the top border (wordmark left, nav centre, language and theme right). The upper field shows Kilimanjaro from directly above, printed in indigo halftone with white snow. A cloth-white jina strip with a double rule spans the lower field: "POLE POLE NDIO MWENDO." in heavy capitals on the left with "Slowly, slowly is the way." under it; on the right one sentence of offer and two actions, red "Plan your climb on WhatsApp" and outlined "Choose a route". The bottom border carries a name plate, "Kilimanjaro · 5,895 m".
- **FORM:** Kanga cloth as page structure; assigned, candidate 4 of 7, seed:9f6ba49c35b73a61.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## 4. Raises and challenger verdicts

The roll dealt six catalog challengers. None beat Kanga on both axes (audience identification, product clarity); all six were declined. Three of them lend a discipline:

- **Raise from the Breton ornament program (declined):** the border repeats in whole units at every width. `background-repeat: round` scales the unit so a whole number fits; a half Kibo at the edge never appears. The vertical border is the same unit turned a quarter.
- **Raise from the chromatophore skin language (declined):** one colour signals. Red is only the route currently drawn or hovered and the primary action. Routes already drawn are printed back in the field ink (indigo, or turmeric in dark mode).
- **Raise from the tensegrity column (declined):** labels are pinned to their points on leader lines. Each label is a small cloth-white plate with a 1.25 px rule, tied to a stamp on the route by a straight line, and carries the camp's name and altitude in tabular figures.
- Viewfinder HUD: declined; a camera overlay says "filmed", the cloth says "made here".
- ASCII live render: declined; it would turn the mountain into text art and loses the Tanzanian reading.
- Oscilloscope bench: declined; an instrument world for a holiday purchase reads as cold.

## 5. Tokens

Names follow the project's Tailwind/shadcn token set (`docs/conventions.md`, theme switch section). Swahili names in the comp's CSS (`--manjano` turmeric, `--nili` indigo, `--wekundu` red, `--majani` leaf green, `--nguo` cloth) are the raw inks; components use only the semantic tokens.

### Colour

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | `oklch(0.83 0.15 85)` turmeric | `oklch(0.22 0.06 268)` indigo | page and cloth field |
| `--foreground` | `oklch(0.24 0.06 268)` indigo | `oklch(0.975 0.012 95)` cloth | text on the field |
| `--card` | `oklch(0.975 0.012 95)` cloth | `oklch(0.27 0.065 268)` | jina strip, ledger, plates, prints |
| `--card-foreground` | `oklch(0.24 0.06 268)` | `oklch(0.975 0.012 95)` | |
| `--muted` | `oklch(0.93 0.04 90)` | `oklch(0.30 0.06 268)` | hover fills |
| `--muted-foreground` | `oklch(0.38 0.05 268)` | `oklch(0.84 0.04 90)` | translations, captions, `dt` |
| `--primary` | `oklch(0.52 0.21 27)` red | `oklch(0.68 0.20 30)` | WhatsApp action only |
| `--primary-foreground` | `oklch(0.975 0.012 95)` | `oklch(0.20 0.06 268)` | |
| `--accent` | `oklch(0.55 0.13 145)` leaf | `oklch(0.70 0.13 145)` | flower centres only |
| `--border` | `oklch(0.24 0.06 268)` | `oklch(0.83 0.15 85)` | double rules, outlines |
| `--ring` | = `--border` | = `--border` | focus |
| `--route` | `oklch(0.52 0.21 27)` | `oklch(0.68 0.20 30)` | active route, stamps |
| `--route-muted` | `oklch(0.36 0.07 268 / 0.55)` | `oklch(0.83 0.15 85 / 0.5)` | routes already shown |
| `--pindo-ground` | `oklch(0.24 0.06 268)` | `oklch(0.17 0.05 268)` | border band |
| `--pindo-ink` | `oklch(0.83 0.15 85)` | `oklch(0.83 0.15 85)` | Kibo motif |
| `--pindo-light` | `oklch(0.975 0.012 95)` | same | snow, flower |
| `--terrain-paper` | = light `--background` | = dark `--background` | unprinted terrain |
| `--terrain-ink` | indigo | turmeric | halftone |
| `--terrain-snow` | cloth | cloth | above 5,000 m |
| `--terrain-shadow` | indigo | `oklch(0.17 0.05 268)` | shadow dots on the snow |

Measured contrast (WCAG 2): indigo on turmeric 9.7:1; indigo on cloth 15.4:1; muted text on cloth 9.4:1; cloth on red button 5.7:1; dark mode cloth on indigo 16.2:1, muted on dark card 9.3:1, indigo on bright red 5.8:1; the red line on turmeric 3.6:1 (graphics need 3:1). Text selection is indigo with turmeric text (inverted in dark).

### Type

| Role | Family (package) | Weight | Size (mobile → desktop) | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Jina / H1 | Unbounded (`@fontsource-variable/unbounded`) | 820 | `clamp(1.9rem, 1rem + 5.6vw, 2.6rem)` → `clamp(2.05rem, 0.9rem + 4.1vw, 5.1rem)` | 0.94 | −0.025em, uppercase |
| H2 (route name, section) | Unbounded | 820 | `clamp(1.6rem, 0.9rem + 4.4vw, 2.1rem)` → `clamp(2rem, 1.2rem + 2.8vw, 4.1rem)` | 0.95 | −0.02em, uppercase |
| Name plate, length chips | Unbounded | 700–750 | 10–13px | 1 | 0.08–0.14em, uppercase |
| Translation line | Onest (`@fontsource-variable/onest`) | 520 | 1rem → 1.3rem | 1.3 | 0 |
| Body | Onest | 400 | 1rem → 1.2rem | 1.5–1.55 | 0, measure ≤ 44ch |
| Facts, prices, altitudes | Onest | 650–700 | 0.95–1.05rem | 1.4 | 0, `tnum` |
| Labels on the map | Onest | 650 / 500 | 12.5px | 1 | 0 |

Both families cover Latin, Latin Extended, Cyrillic and Vietnamese, so `de fr it es pt nl pl tr ru uk id vi` need nothing extra. Minimum functional text is 11px.

| Locale | Display fallback | Body fallback | Notes |
| --- | --- | --- | --- |
| `ar` | Noto Kufi Arabic (geometric, heavy weights match Unbounded) | Noto Sans Arabic | no uppercase in Arabic: drop `text-transform` and tracking under `html[lang="ar"]`; the jina strip mirrors; the border pattern does not |
| `zh`, `zh-Hant`, `ja`, `ko` | Noto Sans SC / TC / JP / KR at 900 | same families at 400 | drop uppercase and negative tracking; H1 one step smaller because CJK sets denser |
| `th` | Noto Sans Thai (looped off) 800 | Noto Sans Thai 400 | line-height of headings 1.15, Thai marks need room |
| `hi` | Noto Sans Devanagari 800 | Noto Sans Devanagari 400 | line-height 1.15 on headings |

The Swahili saying always stays in Latin type with `lang="sw"`; only its translation changes language.

### Space, shape, texture

- Spacing scale (px): 4, 6, 8, 10, 12, 14, 18, 22, 28, 36, 48, 80. Field gutter `clamp(16px, 2.4vw, 32px)` (12px on phones).
- Border band: 44px desktop, 22px phone; top band 64 / 60px because it holds the header plates (44px tall touch targets).
- Radii: 2–3px on plates, buttons and strips (cloth is cut, not moulded); 50% only on stamps.
- Rules: printed double rule around strips and ledger (1.5px ink, 7px cloth, 1.5px ink; 5px gap on phones), single 1.5px rule inside the field edge at 55% opacity.
- Texture: the halftone in the terrain is the only texture. No grain overlay, no paper noise; the turmeric is flat like printed cotton.
- Focus ring: 3px solid `--ring`, 3px offset, 4px radius.
- Theme switch: field's switch; `--switch-track` indigo at 12% (cloth at 14% in dark), `--switch-thumb` cloth (turmeric in dark), `--switch-edge` indigo (turmeric). It sits on the right-hand header plate.

## 6. Motion

Principles:

1. **The cloth stays still; the print moves.** Borders, plates and strips never animate their position. Motion happens inside the field: the camera lifts, the ink of a route runs.
2. **One thing draws at a time.** Exactly one route is red and moving; the rest are printed.
3. **Scroll is the hand.** Route drawing is scrubbed, never on a timer, so a visitor can stop on any route and go back.
4. Content is visible by default (no entrance fades on load). Eases are `power2.inOut` for the camera, `power3.out` for text swaps, `none` for line drawing.

Home page choreography (GSAP 3.15 + ScrollTrigger, as built in the comp):

| Step | Trigger | What happens |
| --- | --- | --- |
| Pin | `#stage`, `start: "top top"`, `end: "+=" + innerHeight * (1.4 + 7 × per) × 0.9`, `pin: true`, `scrub: 0.7`, `anticipatePin: 1`, `invalidateOnRefresh: true`; `per` = 1 desktop, 0.85 phone | the whole first cloth is held while the routes draw |
| 0 → 0.35 | timeline time | hold: the plan view rests so the hero reads |
| 0.35 → 0.75 | | jina strip `autoAlpha: 0, y: −30`, `power2.in` |
| 0.45 → 1.45 | | camera from plan (`phi` 0.02 rad) to oblique (`phi` 0.86 rad ≈ 41° above the horizon), azimuth `theta` 0 → −0.22 rad, framing rect moves from the upper field to the left 60% (desktop) or the top half (phone), hero zoom 1.3 (1.05 phone) → 1 (1.12 phone); `power2.inOut` |
| 0.95 → 1.3 | | ledger appears with the route index ("Njia saba, mlima mmoja") |
| 1.45 + i × per | for each of the 7 routes | previous chapter fades out (0.1), this chapter fades and rises 14px (0.18, `power3.out`), route `i` reveals along its tube over 0.78 × per with `ease: "none"`; name plate in the bottom border switches to "LEMOSHO · SIKU 8 · 1/7" |
| end | | 0.3 hold on the Northern Circuit, then the pin releases into the next cloth |

On phones the timeline is identical, shorter per route (0.85), with fewer labels. "Choose a route" scrolls to the start of the route sequence.

## 7. The 3D mountain

- **Geometry:** `public/terrain/kilimanjaro-1024.png` on desktop (512 grid on phones), as a displaced plane, vertical exaggeration 2.5. Built once in R3F from the decoded heights (see `public/terrain/kilimanjaro.json`).
- **Material:** a custom `ShaderMaterial` (two inks, no lighting model):
  - tone = how much a face turns away from the light compared with flat ground (`(L.y − n·L) / (L.y + 0.25)`), so plains stay bare cloth and only slopes print;
  - masked below about 2,000 m and at the plane's edges, then posterised into four steps (0, 0.16, 0.42, solid) after masking so the fade never prints hairline dots (they alias into moiré on a tilted plane);
  - printed as a 45° screen-space dot screen, cell 5.2px (4.2px on phones) × device pixel ratio, dot area = tone;
  - above 4,900–5,100 m the paper becomes cloth white and its shadow side gets indigo dots;
  - dark mode inverts the logic: the turmeric ink prints the sunlit faces on indigo.
- **Light:** one direction from the north-west, 45° up, as on printed relief maps.
- **Camera:** orthographic. Starts straight down with north up (the plan matches the contour still), lifts to about 41° above the horizon seen from the south-south-west. The frustum is fitted each frame so the massif fills a given rectangle of the field (left 60% desktop, top half phone) and never sits under the text.
- **Routes:** one tube per route (`drawableTube` in `comps/terrain-scene.js`, radius 0.04 world units, 0.05 on phones), revealed by draw range. The active tube is red, unlit, depth test off so it prints over Kibo instead of disappearing behind it. Drawn routes return to the field ink at 55% (50% in dark). Car legs (gate to trailhead) are left out.
- **Labels:** at most four on desktop (trailhead, the camp the line has just reached, the summit-night base, Uhuru Peak), two on phones (latest camp, Uhuru). SVG overlay projected from the 3D points each frame, plates placed with simple collision avoidance against other plates and stamps, flipped to the left when they would leave the field.
- **Hover/tap/click:** an invisible fat tube (radius 0.16) per route for raycasting. Hover turns that route red and the cursor to a pointer; click or tap opens its `href` (`/kilimanjaro/<slug>`). The canvas is `aria-hidden`; every route is also a real link in the ledger index and in each chapter, so the canvas is never the only way in.
- **Loading:** the canvas, three and the shader are a separate chunk imported after first paint, in `requestIdleCallback` (1.2s timeout), and only when the stage qualifies (section 11). Until then, and forever when it does not, the contour still is shown. The canvas fades in over 700ms when its first frame is rendered; the still fades out under it.
- **Rendering:** on demand only (scroll, resize, hover, theme). No animation loop, so an idle page costs no GPU.

## 8. Home page

| # | Section | Phone (360–430px) | Desktop |
| --- | --- | --- | --- |
| 1 | **Cloth 1, hero** | Top band 60px with two plates: wordmark (flower + "Maua / Adventures") and controls (language globe, theme switch, menu). Field: printed plan of the mountain in the top 45%. Jina strip below: H1 in three lines, translation, offer sentence, full-width red WhatsApp button, outlined "Choose a route". Name plate in the bottom border. | Top band 64px with three plates: wordmark, nav (Kilimanjaro, Safaris, Meru & Lengai, Day trips, About us), controls. Mountain across the upper 60% of the field. Jina strip across the lower field, H1 left and offer plus actions right. |
| 2 | **Same cloth, routes (pinned)** | Mountain tilts into the top half; ledger takes the bottom half: route name, "6 or 7 days · camping · south-west", one sentence, length chips, start and price, "Ask about dates" (red) and "Details". | Mountain on the left 60%; ledger on the right (max 500px): name, meta line, sentence, the camps in order ("Machame 3,021 — Shira 3,830 — …"), length chips that change the price and links, four facts (start, summit-night base, distance walked, price range per person), two actions. |
| 3 | **Cloth 2, who walks with you** | Saying "Tuko pamoja." / "We go up together.", Jackson's story in two short paragraphs, then the photos stacked as framed prints (`omari.jpg`, `4e0a7253.jpg`), each with name and role. | Three columns: text, Omary large, the high-camp photo lower and smaller (offset, not aligned). |
| 4 | **Cloth 3, safaris** (not in comp) | Saying "Haraka haraka haina baraka." ("Hurry hurry has no blessing.") for unhurried game drives. Safaris as a ledger list, not cards: name, days, parks, from-price, one photo per safari (`img-7767.jpg`, `dsc-695.jpg`, `dsc-7.jpg`, `wilderbeest.jpg`). | Same, two-column ledger with the photo of the hovered row printed in the field. |
| 5 | **Cloth 4, before you come** (not in comp) | Packing list, preparation, FAQ, group departures as a compact index. | Same, four columns. |
| 6 | **Last strip, enquiry** | A cloth-white strip with the enquiry builder (section 10). | Same, wider. |
| 7 | **Footer** | Address, registration number, email, WhatsApp, terrain credit line, legal links, language list. | Same, in the bottom border's colours. |

Each cloth uses the same border and spacing; what changes is the saying and the field's content, so the scroll has rhythm without new components.

## 9. Route detail page (`/kilimanjaro/<route>-<days>-days`)

- **Cloth header:** the border with the route's name plate ("LEMOSHO · SIKU 8"), jina strip with the route name in Unbounded and a short line ("From the far west, through rainforest onto the Shira Plateau"). Length chips switch between variants (7/8 days) and change the URL.
- **Field:** the same 3D mountain locked to this route, oblique view, all camps labelled; scroll scrubs the route day by day. Day *n* is a section of the ledger: day number, from → to, altitude gain, walking time and distance as Maua gives them, the itinerary text, meals, where you sleep. The line on the mountain is drawn up to the end of that day. Phones: mountain sticky at the top 40%, days scroll below it.
- **Altitude:** a single printed profile of the route (indigo fill, red line for the current day) above the day list. Altitudes come from the data file; where Maua's and the reference differ the page shows Maua's.
- **Price table:** four tiers (solo, 2–3, 4–5, 6+) as a plain table with tabular figures; the tier matching the chosen group size is outlined. Note under it: what is included (the 16 items), what is not, optional extras.
- **Proof:** guides' names and photos, the inclusions "Portable oxygen tanks & oximeter" and "Team Kilimanjaro rescue fees". No ratings until real numbers exist.
- **Action:** the enquiry strip, prefilled with this route and length; sticky on phones as a single bar with the price for the chosen group and "Ask about dates".

## 10. Booking and enquiry flow

No form data reaches our server (decision 2 taken on 2026-12-08 in `docs/conventions.md`).

1. The visitor chooses route and length (chips), a month or a date (native `<input type="month">`, with a "flexible" option), and the number of climbers (stepper, 1–12).
2. The strip shows the matching tier and the total: "4 climbers · USD 1,855 per person · USD 7,420 in total", with the tier table one tap away. Prices come from `content/data/kilimanjaro-routes.json`.
3. A message preview, editable, in the visitor's language with route names untranslated:
   > Hello Maua, we would like to climb the 8 Days Lemosho Route in February 2027. We are 4 climbers. Price shown: USD 1,855 per person. Name: …
4. Two buttons: **Send on WhatsApp** (red, `https://wa.me/255764572961?text=…`) and **Send by email** (`mailto:info@mauaadventures.com?subject=…&body=…`). A third quiet link copies the text.
5. Under the buttons, one sentence on what happens next (Maua replies and agrees the itinerary and dates). Deposit, payment and cancellation terms are not in the scraped content for climbs; they go here once Maua supplies them, as does a response time.

Safaris use the same strip with "days" and "comfort level" in place of route and length.

## 11. Reduced motion and low-power fallbacks

Stage choice, following Entwirren's `stage-choice.ts`: start the canvas only when all hold:

- `prefers-reduced-motion` is not `reduce`;
- `navigator.connection.saveData` is not on and the effective type is not `2g`/`slow-2g`;
- WebGL2 is available and the renderer is not a software rasteriser (`WEBGL_debug_renderer_info` does not report SwiftShader/llvmpipe);
- `navigator.deviceMemory` ≥ 4 (when reported) and `hardwareConcurrency` ≥ 4.

Otherwise the field shows **`public/terrain/kilimanjaro-contours.svg`** restyled for this world: contours in indigo (minor 0.5px at 28%, index 1.1px at 50%), routes in red at 2.6px, car legs hidden, on turmeric (dark: turmeric lines on indigo). It is inlined so it costs no request.

With reduced motion there is no pin and no scrub: the cloth becomes a normal stacked page (still map, jina strip, route index, every route chapter in order, each with its links and actions). CSS transitions are cut by the global reduced-motion block, and the theme switch's parts carry `motion-reduce:transition-none`, as in field.

## 12. Performance budget

| Item | Budget |
| --- | --- |
| LCP element | the H1 in the jina strip (text, rendered by the server), or the inline contour SVG; never the canvas |
| Fonts | two variable woff2 subsets for Latin (Unbounded about 40 KB, Onest about 35 KB), `font-display: swap`, Unbounded preloaded; other subsets by `unicode-range` |
| Critical CSS + HTML | < 35 KB compressed for the home page, border units are tiny inline SVG data URIs |
| JS before interaction | < 60 KB compressed: React, router, the GSAP core + ScrollTrigger is loaded on idle too (the page reads without it) |
| 3D chunk | three + R3F + shader ≈ 160 KB compressed, plus `kilimanjaro-512.png` (230 KB) on phones or `-1024.png` (616 KB) on desktop and `routes.json` (56 KB gzip), all fetched only after first paint and only when the stage qualifies |
| Photos | AVIF + WebP, `srcset` 480/800/1200/1600 widths, lazy below the fold, width/height set; no photo above the fold on the home page |
| Rendering | on demand, device pixel ratio capped at 2, no idle animation loop |

Lighthouse 100 plan: no layout shift (field and strips have fixed geometry, the canvas sits on top of the still), no render-blocking third-party, preconnect not needed (everything self-hosted), the 3D import after `requestIdleCallback` so it never counts in Total Blocking Time, `content-visibility: auto` on cloths below the fold.

## 13. Accessibility

- Every route is reachable by keyboard without the canvas: the index list in the ledger, each chapter's links, the route pages.
- The canvas is `aria-hidden`; the still has `role="img"` and an `aria-label` listing the seven routes.
- The Swahili sayings carry `lang="sw"` and are paired with visible translations, not tooltips.
- Pinned scrolling never traps the keyboard: Tab moves through the chapter links; focusing a chapter link scrolls the timeline to that route.
- Touch targets: header controls 44px, buttons 46–52px, length chips 40–44px.
- Contrast numbers in section 5. Red is never the only signal: the active route also shows its name in the border plate and the ledger.
- The canvas click shows its destination in an `aria-live` status before navigating.
- RTL: plates, strips and ledger use logical properties and mirror; the border pattern, the mountain and the photos do not.

## 14. Library picks

From the conventions and `pick-ui-library`:

- **shadcn on Base UI** for the language panel, the mobile menu (a sheet that slides from the top border) and the enquiry strip's popover table. Restyled to plates and double rules.
- **GSAP + ScrollTrigger** for the pinned sequence (already in the stack).
- **React Three Fiber + drei** for the scene; drei only for `useTexture`-free loading helpers and `Line` if tubes become too heavy on phones.
- **NumberFlow** for the price total when the group size changes: earned, because the number is the decision. Not in `docs/conventions.md` yet, so **ask before adding**.
- Nothing else. No Motion: CSS transitions cover hover and the chips.

## 15. Risks and what Noel must decide

- **Cultural reading.** The border units and the halftone are original, not copied from real kangas, and the sayings are common phrases. Still, Maua should look at it: a Tanzanian team may love it or find it too much for a mountain company. This is the main risk of the direction.
- **Turmeric fatigue.** A drenched page is loud. The cloth-white strips carry all long reading; inner pages (itineraries, legal) should use a quieter cloth (white field, border only at the top).
- **The halftone at small sizes** reads as texture before it reads as a mountain on phones. The snow cap and the red route make it legible once drawing starts; the hero relies on the saying.
- **Swahili sayings in 20 languages:** they stay in Swahili with translated glosses. Noel decides whether that is right for all locales.
- **Logo:** the comp uses a typeset wordmark with the flower from the border. The current logo (antelope in a green ring) does not fit this world; redraw or keep is Maua's call.
- **Prices in the comp** are copied from the scrape, including contradictions (Lemosho 7 days USD 1,700 for 6+). They must be confirmed before launch.
- **Labels on the oblique view** can collide on dense routes (Rongai, Northern Circuit); the comp's collision avoidance is simple. The real build should precompute label anchors per route.

Decide: (1) this direction or another, (2) whether the Swahili saying leads in every language, (3) the logo, (4) NumberFlow yes or no.
