# Direction C: Summit night

Comp: [`comps/direction-c.html`](comps/direction-c.html) (open it in a browser; it needs the
network for fonts, GSAP and three.js). Screenshots: `comps/shots/direction-c-*.png`.

## 1. Name and idea

**Summit night.** The home page is the last night on Kilimanjaro: it starts at midnight in
the dark, the routes are walked by headlamps one after another, and the page itself turns
from night to dawn as you scroll, until the sun reaches the crater rim and every route stands
red on a warm mountain.

## 2. Why it fits Maua

- Maua's own route pages describe the moment this direction is built on: "We start off at
  around midnight … We should be on the crater rim at Stella Point (5739m) as the first rays
  of the sun hit us … Another hour's walking takes us to the summit, Uhuru Peak (5895m)"
  (`content/data/kilimanjaro-routes.json`, Lemosho day 8). Every climber who books is buying
  that night. Nobody else's site can be more literal about it, because it is Maua's text.
- The visitor's real question is "can I do this, and with whom". Summit night is where both
  are answered: it is the hard part, and it is the part where the guide matters. The page
  shows the hard part plainly (time, altitude, cold, dark) instead of hiding it behind sunset
  photos, which is what an operator you can trust would do.
- The imagery we have is documentary and people-first, with no clean photograph of Kibo
  (`PRODUCT.md`, Evidence on Hand). This direction does not need one: the mountain is drawn
  from the real heightmap (`public/terrain/`), and the photos appear as film frames between the
  night and the day: `omari.jpg` (Omary pointing up the trail with Kibo behind),
  `4e0a7253.jpg` (a climber writing by his tent below snow), `4e0a6972-1.jpeg` (a climber in
  cloud), `mauar2.jpg` (Karanga Camp sign with the south face).
- The red routes, the clickable mountain and the WhatsApp action are the product; the night
  is only the light they are shown in.

## 3. Direction contract

- **THESIS:** The home page is one summit night, midnight to sunrise, scrubbed by scroll: the
  page ground is the sky and changes with the clock, and the routes are walked by headlamps
  up a real model of Kibo. It refuses the category default: a sunset hero photo with "Climb
  Kilimanjaro" and a row of equal route cards.
- **OWN-WORLD:** Night indigo `oklch(0.16 0.035 275)` moving through violet and dawn rose to
  apricot `oklch(0.79 0.12 62)` and morning ice-blue. Headlamp warm white for points of light,
  one signal red for routes and the primary action. Anybody ultra-expanded light caps for
  titles, condensed numerals for readouts; Commissioner for reading. Four corner readouts
  (clock, route, altitude, place) around an empty centre. Sharp corners (2-4 px), hairline
  borders, no shadows, no glass, no glow.
- **STORY:** The visitor sees the mountain at night and learns that the climb ends in a
  midnight start (true, specific, a little frightening). Scrolling walks each of the seven
  routes with its days, distance on foot, gate and price, and an altitude profile. At dawn all
  routes stand on the mountain; the visitor clicks one, or reads the route list, then asks
  about dates on WhatsApp with route, month and group size already written.
- **FIRST VIEWPORT:** Full-bleed WebGL night: Kibo's south face and Mawenzi from a low
  south-east viewpoint, stars, a line of headlamps on the Barafu to Uhuru path. Centred title
  card in the lower third: "We start at midnight." (Anybody 250, width 150, caps), one
  sentence of offer, two buttons: red "Ask about your dates" (WhatsApp, prefilled) and quiet
  "Choose a route". Corners: clock 23:40 top-left, route top-right, altitude of the leading
  headlamp bottom-left, Uhuru 5,895 m bottom-right. Header on top: wordmark, nav, language,
  theme switch.
- **FORM:** grounded alternate, candidate 2 of 7 (my ordered list: survey sheet, summit night,
  park signboards, kanga cloth, expedition logbook, vegetation-zone plate, Tingatinga),
  seed:9f6ba49c35b73a61.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## 4. Raises and challenger verdicts

The roll dealt six catalog challengers. None beat this direction on both audience
identification and product clarity; each was declined. Three gave a discipline this direction
now carries:

- **Raise from the viewfinder HUD (declined):** readouts are ranked one per corner and the
  centre stays empty for the subject. Clock top-left, route top-right, altitude bottom-left,
  place or day count bottom-right; nothing else is allowed into the corners and nothing
  readout-like enters the centre.
- **Raise from the chromatophore skin language (declined):** one signal colour. Red marks the
  route being walked, the clickable lines and the primary action, and nothing else. Hover dims
  the other routes instead of adding a second colour.
- **Raise from the oscilloscope bench (declined):** the altitude profile is the one measured
  graph. It appears in each chapter (drawing in step with the 3D line), in each row of the
  route list and big on the route page. Everything else is atmosphere and is never charted.

Verdicts for the rest, one line each:

- **Tensegrity column:** declined; a force diagram says nothing a climber needs, and
  leader-line labels would crowd the empty centre this direction depends on.
- **Breton ornament program:** declined; a pattern grammar belongs to a craft world
  (direction A), not to a night lit by headlamps.
- **ASCII live render:** declined; glyph-density tone would turn the real mountain into a
  gimmick and fail the reader who wants the route, not the effect.

## 5. Tokens

Colours are OKLCH. Dark is the night and is this direction's signature; light is "the morning
after": the same story in flat daylight. Default follows the OS as `docs/conventions.md`
requires.

### Time of day (both themes read these)

| Token | Value | Use |
| --- | --- | --- |
| `--night` | `oklch(0.16 0.035 275)` | ground from midnight until about route 3 |
| `--night-violet` | `oklch(0.24 0.06 290)` | ground as the routes finish (about 02:30-05:00) |
| `--dawn-rose` | `oklch(0.44 0.12 15)` | the short band before sunrise |
| `--dawn-apricot` | `oklch(0.79 0.12 62)` | sunrise at Stella Point, the route list |
| `--morning` | `oklch(0.93 0.04 70)` | below the stage, photo frames |
| `--day` | `oklch(0.965 0.012 240)` | enquiry, footer; light theme ground |
| `--headlamp` | `oklch(0.96 0.03 85)` | headlamp points, warm white |
| `--snow` | `oklch(0.93 0.02 240)` | stars, snow cap |

`--background` is not fixed: it is `var(--ground)`, set on `<html>` from scroll position by
interpolating these stops in OKLCH (shortest hue path). The ink flips when the ground's
lightness crosses 0.6 (`data-ink="night|day"` on `<html>`).

### Semantic tokens

| Token | Dark (night) | Light (morning after) |
| --- | --- | --- |
| `--background` | `var(--ground)`, starts at `--night` | `var(--ground)`, `--day` to `oklch(0.95 0.03 75)` |
| `--foreground` | `oklch(0.95 0.02 85)` on night; `oklch(0.2 0.04 275)` once the ground is light | `oklch(0.2 0.04 275)` |
| `--muted-foreground` | `oklch(0.78 0.03 280)` / `oklch(0.42 0.04 275)` | `oklch(0.42 0.04 275)` |
| `--card` | none; text sits on the ground. Overlays (sheet, language panel): `oklch(0.21 0.045 282)` | `oklch(0.99 0.005 240)` |
| `--muted` | `oklch(0.22 0.05 285)` | `oklch(0.92 0.015 240)` |
| `--border` | `oklch(0.95 0.02 85 / 0.18)` | `oklch(0.2 0.04 275 / 0.16)` |
| `--primary` | `oklch(0.52 0.2 27)` | `oklch(0.52 0.2 27)` |
| `--primary-hover` | `oklch(0.47 0.19 27)` | `oklch(0.47 0.19 27)` |
| `--primary-foreground` | `oklch(0.985 0.01 85)` | `oklch(0.985 0.01 85)` |
| `--accent` | `--dawn-apricot` (focus, selection of non-route things) | `oklch(0.72 0.13 60)` |
| `--ring` | `oklch(0.85 0.12 70)` | `oklch(0.52 0.2 27)` |
| `--route` | `oklch(0.64 0.22 27)` | `oklch(0.55 0.22 27)` |
| `--route-muted` | `oklch(0.64 0.22 27 / 0.32)` | `oklch(0.55 0.22 27 / 0.3)` |
| `--route-active` | `--route` at full opacity; others drop to 0.35 | same |

### Terrain (shader uniforms, sRGB-encoded floats)

| Name | Night | Dawn | Light theme |
| --- | --- | --- | --- |
| rock albedo | `0.21 0.22 0.30` | `0.50 0.40 0.33` | `0.84 0.83 0.84` |
| forest albedo (< 2,500 m, fades to 3,300 m) | `0.12 0.15 0.19` | `0.25 0.29 0.19` | `0.76 0.81 0.74` |
| snow (> 5,250 m on flat ground, all > 5,700 m) | `0.70 0.76 0.92` | `1.0 0.95 0.90` | `0.99 0.995 1.0` |
| ambient | `0.12 0.13 0.25` | `0.50 0.44 0.46` | `0.70 0.74 0.82` |
| key light | moon from the south-west, `0.66 0.74 1.05` | sun from the east, rising, `1.25 0.80 0.52` | sun from the east, `0.42 0.38 0.34` |
| fog colour | `var(--ground)` every frame | same | same |

### Type

| Role | Family and settings | Size | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Title (hero h1) | Anybody, wght 250, wdth 150 (135 on phones), uppercase | `clamp(2.1rem, 5.6vw, 5.25rem)` | 0.98 | 0.04em |
| Section title | Anybody 250, wdth 150, uppercase | `clamp(2.4rem, 6vw, 5.5rem)` | 0.95 | 0.03em |
| Chapter / route name | Anybody 300, wdth 140, uppercase | `clamp(2rem, 3.6vw, 3.25rem)` | 0.98 | 0.03em |
| Route list name | Anybody 400, wdth 125, uppercase | `clamp(1.4rem, 2.4vw, 2.1rem)` | 1 | 0.02em |
| Readout figure | Anybody 600, wdth 62, tabular figures | `clamp(1.5rem, 2.6vw, 2.25rem)` | 1 | 0.02em |
| Readout label | Anybody 500, wdth 70, uppercase | 0.8125rem | 1.2 | 0.08em |
| Body | Commissioner 400 (600 for strong) | 1rem (17px from 1280 px) | 1.6 | 0 |
| Lead | Commissioner 400 | `clamp(1rem, 1.25vw, 1.125rem)` | 1.6 | 0 |
| Small | Commissioner 400 | 0.875rem | 1.5 | 0 |
| Button | Commissioner 600 | 1rem | 1 | 0 |

Packages: `@fontsource-variable/anybody` (the "standard" file carries both wght 100-900 and
wdth 50-150; subsets latin, latin-ext, vietnamese) and `@fontsource-variable/commissioner`
(wght; latin, latin-ext, cyrillic, cyrillic-ext, greek, vietnamese). Body measure 60-70ch.

**Scripts.**

| Locales | Display | Body | Notes |
| --- | --- | --- | --- |
| en de fr it es pt nl pl tr id vi | Anybody | Commissioner | Both cover latin-ext and Vietnamese. |
| ru uk | Commissioner 300, uppercase, tracking 0.06em | Commissioner | Anybody has no Cyrillic; titles lose the ultra-wide look but keep the light caps. |
| ar | Noto Kufi Arabic 300 / 600 | Noto Sans Arabic 400 | No uppercase, no letter-spacing; mirror the corner readouts (logical `start`/`end`), not the 3D scene. |
| zh zh-Hant | Noto Sans SC / TC 300 | Noto Sans SC / TC 400 | No uppercase or tracking; title size steps down one level; line height 1.3 for titles. |
| ja | Noto Sans JP 300 | Noto Sans JP 400 | As zh. |
| ko | Noto Sans KR 300 | Noto Sans KR 400 | As zh. |
| th | Noto Sans Thai 300 | Noto Sans Thai 400 | Body line height 1.75; titles 1.2. |
| hi | Noto Sans Devanagari 300 | Noto Sans Devanagari 400 | Body line height 1.7; titles 1.2. |

Readout figures stay in Anybody (Latin digits) in every locale; numbers are formatted with
`Intl.NumberFormat(locale)` but with `numberingSystem: "latn"` so altitudes and times look the
same across languages.

### Space, shape, texture

- Spacing scale (rem): 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4.5, 7. Page gutter
  `clamp(16px, 4vw, 56px)`. Sections: 7rem vertical padding on desktop, 4.5rem on phones; more
  space above a title than below it.
- Radii: 2px (images), 4px (buttons, inputs, tooltips), full for the theme switch only.
- Borders: 1px hairlines in `--border`. No shadows anywhere except the theme switch.
- Texture: none in the UI. The only texture is the star field and the photographs' own grain.
  No noise overlay, no gradients on surfaces; colour changes come from the ground itself.
- Focus: 2px solid `--ring`, offset 3px, radius 2px; visible on every interactive element and
  on canvas route targets (see section 7).
- Selection: `--primary` background, `--primary-foreground` text. Caret: `--route`.

### Theme switch

Same component as `docs/conventions.md`; only tokens change.

| Token | Dark | Light |
| --- | --- | --- |
| `--switch-track` | `oklch(0.26 0.05 285)` | `oklch(0.9 0.02 240)` |
| `--switch-thumb` | `oklch(0.95 0.02 85)` | `oklch(0.99 0.005 85)` |
| `--switch-edge` | `oklch(0.95 0.02 85 / 0.3)` | `oklch(0.2 0.04 275 / 0.22)` |
| `--switch-inset` | `inset 0 1px 2px oklch(0 0 0 / 0.25)` | same |
| `--switch-contact` | `0 1px 3px oklch(0 0 0 / 0.35)` | `0 1px 3px oklch(0.2 0.04 275 / 0.25)` |
| `--switch-duration` / `--switch-ease` | `200ms` / `cubic-bezier(0.34, 1.45, 0.64, 1)` | same |

## 6. Motion

**Principles.**

1. One authored sequence: the climb. Everything else is quiet (150 ms colour changes on hover,
   no entrance animations on ordinary sections).
2. Scroll is the clock. Nothing in the climb moves on its own except the headlamps in the
   hero, which walk slowly so the first screen is alive before anyone scrolls.
3. Motion follows the mountain: lines draw in the direction people walk; the camera moves like
   someone looking up the route, never spins.
4. Content is visible by default. If GSAP never loads, the page reads top to bottom with the
   route list, the frames and the enquiry; the stage shows the still.

**Choreography (home page).** One `ScrollTrigger` on `.stage` (`start: "top top"`,
`end: "bottom bottom"`; the stage is 900vh on desktop, 820vh on phones, its inner
`.stage-sticky` is `position: sticky; height: 100svh`). Its progress `P` drives two things:

- the 3D scene, through an exponentially smoothed copy of `P` (`k = 1 - exp(-dt * 9)`, snaps
  when the jump is larger than 0.25, so a jump link does not crawl), and
- one GSAP timeline with `scrub: 0.4` for the DOM, so text and lines stay in step.

| `P` | Clock | What happens | DOM tween | Ease |
| --- | --- | --- | --- | --- |
| 0-0.07 | 23:40 | Hero. Headlamps walk Barafu to Uhuru in real time (about 3 minutes a loop). | none | |
| 0.07-0.13 | 23:55 | Title card lifts away; camera rises from the low south-east view to the high south view of the whole mountain (`P` 0.06-0.2). | `.title-card` autoAlpha 0, y -40, letter-spacing to 0.02em, duration 0.06 | `power2.in` |
| 0.16-0.80 | 00:30-05:00 | Seven chapters, one per route, each `SPAN = 0.094`. In each: the route's red line draws over the first 80% of its span with 9-16 headlamps at its front; the chapter card wipes in from the top (`clip-path: inset(0 0 100% 0)` to `inset(0)`, y 24 to 0, 18% of the span), its altitude profile draws in step (`stroke-dashoffset` 1 to 0 with `pathLength="1"`, linear), and the card leaves (autoAlpha 0, y -16) in the last 14% of the span. | per route | `power3.out` in, `none` for drawing, `power2.in` out |
| 0.80-0.86 | 05:00-05:30 | Quiet stretch: no text on screen while the ground passes the middle lightness (contrast reason, see 13). | none | |
| 0.84-0.95 | 05:30-06:15 | Dawn: terrain uniform `uDawn` 0 to 1, sun rises from below the horizon to about 25 degrees in the east, stars fade (0.82-0.9), camera swings to the dawn view (0.8-0.95). Ground goes violet, rose, apricot. | none | `smoothstep` |
| 0.93-1 | 06:15-06:45 | Dawn card "First light, Stella Point" fades in over the sky; routes become clickable. | `.dawn-card` autoAlpha 0 to 1, y 24 to 0, duration 0.04 | `power3.out` |

Draw order follows `routes.json` `order`: Lemosho, Machame, Marangu, Shira, Rongai, Umbwe,
Northern Circuit (one line per route family; variants share geometry).

**Page ground.** A passive scroll listener sets `--ground` from these stops (dark theme):
night until 30% of the stage, violet at 80%, rose at 86.5%, apricot at 90% and through the
top of the route list, morning 1.2 screens into the route list, day by the frames. Light
theme: day throughout, warming slightly at the dawn. The listener writes one custom property
and one data attribute; the browser repaints only the background.

**Phones.** The whole network does not fit a portrait screen, so the camera orbits: for each
route it stands behind that route's gate (8 units out along the gate-to-summit direction,
7 up) and looks at a point 40% of the way from the summit to the gate. The route then draws
up the screen towards Kibo. Between routes the camera eases round the mountain (lerp 0.05 a
frame). A projection offset keeps the action in the top 60% above the chapter card. Fewer
headlamps (10), DPR capped at 1.5, no star rotation, 500 stars instead of 1,400.

**Small motion.** Buttons: background 150 ms linear, 1 px press. Route list rows: the mini
profile turns red and the name red on hover/focus, 150 ms. Theme switch per conventions.

## 7. The 3D mountain

- **Geometry:** `public/terrain/kilimanjaro-512.png` decoded on the CPU, a 256 × 192 grid
  (every second pixel) displaced in a plane 10 units wide; vertical exaggeration 2.1 (Kibo
  reads as the broad dome it is; 2.4 made it a spike). Normals from `computeVertexNormals`.
  Desktop with a fast GPU may use the full 512 grid.
- **Material:** one `ShaderMaterial`: albedo from elevation (forest below 2,500-3,300 m,
  rock above, snow above 5,250 m where the slope is gentle and everywhere above 5,700 m),
  Lambert lighting from a moon and a sun, an ambient that warms with `uDawn`, distance fog and
  a soft fade at the heightmap's edges, both to the page ground colour. The scene has no
  background: the renderer clears to transparent and the page ground is the sky.
- **Lights:** night: moon from the south-west and above (so the faces we look at have
  relief), cool blue-white. Dawn: sun from the east over Mawenzi, rising from -9 to about 25
  degrees, warm. Light theme: flat daylight, pale relief, so dark text reads over the land.
- **Camera:** three keyframes, blended with smoothstep:

  | Moment | Position | Target | FOV |
  | --- | --- | --- | --- |
  | Hero (desktop) | (4.4, 1.85, 6.6) | (0.75, 1.45, -0.55) | 24 |
  | Climb (desktop) | (0.95, 8.2, 10.2) | (0.5, 0.3, -0.3) | 28 |
  | Dawn (desktop) | (3.7, 3.0, 8.4) | (0.2, 1.0, -0.5) | 26 |
  | Hero (phone) | (3.7, 1.75, 6.0) | (0.72, 1.2, -0.5) | 24 |
  | Climb (phone) | per-route orbit, see 6 | | 40 |
  | Dawn (phone) | (3.5, 2.6, 7.4) | (0.7, 0.95, -0.5) | 34 |

- **Routes:** walked legs only (drive legs from Londorossi are not drawn). A `TubeGeometry`
  along a centripetal Catmull-Rom through the path, lifted 20 m above the surface, radius
  0.0095 units (about 50 m) on desktop and 0.0105 on phones; it is revealed with
  `setDrawRange` so the line grows in walking order. Colour `--route`, converted from OKLCH
  each frame so the theme switch is instant.
- **Headlamps:** a `Points` buffer of 9-16 crisp round points (no glow, alpha edge only)
  spaced 0.6% of the route length behind the drawing front; the first one slightly larger. In
  the hero they loop the Barafu to Uhuru stretch at walking pace. In the light theme they are
  route red, small.
- **Readouts:** the bottom-left altitude is the leading headlamp's height converted back to
  metres and rounded to 10 m; the top-right shows the route; bottom-right shows "Route 3 of 7"
  and the days.
- **Pointing and clicking:** each route has an invisible fat tube (radius 0.09) for hit tests.
  Only fully drawn routes respond. Hover: pointer cursor, the route stays at full opacity and
  the others drop to 0.35, a small tooltip "Lemosho · 7 or 8 days". Click/tap: navigate to the
  route's `href` (`/kilimanjaro/<slug>`). Keyboard: canvas routes are not in the tab order;
  the chapter links and the route list are the keyboard path (the canvas is `aria-hidden`).
- **Lazy loading:** the canvas, three.js, React Three Fiber and GSAP load in one dynamic chunk
  after first paint (`requestIdleCallback`, and only when the stage qualifies, see 11). Until
  then the still (see 12) holds the exact framing of the hero, so the swap is invisible.
  The terrain PNG (230 KB) and `routes.json` (56 KB gzipped) are fetched by that chunk only.
- **R3F notes:** build the geometry once in a `useMemo`; drive everything from refs inside
  `useFrame` (no React state per frame); use drei's `PerformanceMonitor` to drop DPR and the
  headlamp count when frames fall below 50 fps; `frameloop="demand"` when the stage is off
  screen (IntersectionObserver).

## 8. Home page, section by section

| # | Section | Phone (360-430 px) | Desktop (1280-1600 px) |
| --- | --- | --- | --- |
| 1 | Header | Fixed, transparent. Wordmark "MAUA", language (globe only), theme switch, menu button (44 px). Ink follows the ground; once the stage has scrolled away the header takes the ground colour and a hairline, so titles never run under it. | Wordmark "MAUA ADVENTURES · MOSHI", nav (Kilimanjaro, Safaris, Day trips, About us), language "EN", theme switch. |
| 2 | Stage: hero | 100svh. Two readouts only (clock top-left, route top-right). Mountain in the upper half. Title (Anybody wdth 135), one sentence, full-width stacked buttons at the bottom; the red WhatsApp button is the first thing a thumb reaches. | Four corner readouts, mountain centred, title card centred in the lower third, buttons side by side. |
| 3 | Stage: the climb | Orbiting camera; chapter card pinned to the bottom (route name, days, km on foot, gate, from-price, profile, "See the … route" link). | Whole network from the south; chapter card bottom-left; readouts in all corners. |
| 4 | Stage: dawn | Dawn card at the top over the sky, mountain below; "tap a line". | Dawn card top-left over the sky; mountain right of centre. |
| 5 | Seven ways up | Title, one paragraph (prices per person for 6+, park fees and two Moshi nights included). Each route: name + arrow, days and from-price, full-width profile. | Rows: name, days, km on foot, start gate, from-price, profile, arrow. A real list of links; the route picker for keyboard and screen reader users. Map credit under it. |
| 6 | The days before | Two-column frames, Omary full width, captions with names and places. | Asymmetric frame grid: Omary tall left, two frames right, Karanga Camp wide below. |
| 7 | After the mountain (not in the comp) | Daylight. Three safari lengths as a horizontal scroller of real photos (`img-7767.jpg`, `dsc-695.jpg`, `wilderbeest.jpg`) with days and from-price; day trips listed without prices ("ask us"). | Same as a three-column strip. |
| 8 | Your guides (not in the comp) | Portraits of Jackson Charles, Justine Valentino, Omary Mduli and Fadhir Hamza, with roles and years from `company.json` (spellings as Maua lists them); a line on the Vision Trust centre. | Same, four across. |
| 9 | Ask about your dates | Builder: route, month, group size (four toggles), price for that tier, message preview, WhatsApp button, email link. | Two columns: title and terms on the left, builder on the right. |
| 10 | Footer | Address, registration, contacts, map credit, legal links, language. | Three columns. |

## 9. Route detail page (`/kilimanjaro/<slug>`)

- **Top (night):** the same 3D scene, camera behind this route's gate looking up it (the
  phone orbit view, on desktop too), the route fully drawn in red and the others at 15%.
  Title "Lemosho" (Anybody wide), a line "8 days on the mountain, 10 with arrival and
  departure", from-price, and the red WhatsApp button. Variant switch (7 days / 8 days) as a
  two-segment toggle when the route has two.
- **The profile (the measured graph):** full width, altitude against distance, one tick per
  camp with its name and altitude, day numbers under the axis. Scrolling the itinerary
  highlights that day's stretch of the profile and of the 3D line.
- **Day by day:** each day is a row: day number, from and to, altitude gained or lost,
  distance, hours, accommodation, the text. Read mode: Commissioner at 17-18 px, 65ch.
- **Summit day** gets the clock treatment in its row: "around 00:00 leave Barafu, 4,640 m ·
  first light on the crater rim at Stella Point, 5,739 m · about an hour more to Uhuru,
  5,895 m · back to Barafu for breakfast · Millennium Camp". The page ground of that block
  shifts from night to dawn as it scrolls past, the only place the time shift repeats.
- **Price:** a four-column table, solo / 2-3 / 4-5 / 6+, per person, with the line "park
  fees, rescue fees, VAT and two nights in Moshi included".
- **Included / not included:** two plain lists from `shared.inclusions` and `exclusions`.
- **Phone:** a sticky bottom bar with the price for the chosen group size and "Ask about
  dates" that opens the enquiry sheet.

## 10. Booking and enquiry

No server, no form submission (decision taken in `docs/conventions.md`).

1. Visitor picks route and variant (preselected on a route page), month (or "Not sure yet"),
   group size (1, 2-3, 4-5, 6+). Optional: their first name.
2. The listed per-person price for that tier shows immediately (`USD 1,955`), with "as listed
   for this group size".
3. A message preview shows exactly what will be sent:

   > Hello Maua Adventures,
   > We would like to climb Kilimanjaro on the Lemosho route (8 days), February 2027,
   > 2 to 3 climbers.
   > Your listed price is USD 1,955 per person. Could you tell us which dates are possible?

4. "Send on WhatsApp" opens `https://wa.me/255764572961?text=…`; "Email instead" opens
   `mailto:info@mauaadventures.com` with the same subject and body.
5. Under the buttons, in small text: "Nothing is booked until we agree the plan. Then a 10%
   deposit holds it; the rest is paid on arrival." (from the terms).

On phones the builder is a bottom sheet (Base UI Dialog) from the sticky bar; on desktop it
is inline. The hero's WhatsApp button skips the builder and sends a general message.

## 11. Reduced motion and low power

**Stage choice** (as Entwirren's `stage-choice.ts`): start the 3D only if all hold:
`prefers-reduced-motion` is not `reduce`; `navigator.connection.saveData` is not true; WebGL2
is available and the renderer is not a software one (`WEBGL_debug_renderer_info` does not
report SwiftShader, llvmpipe or Basic Render); `navigator.deviceMemory` is at least 4 where
reported and `hardwareConcurrency` at least 4.

**Fallback stage.** One screen (100svh), not pinned. The still is
`public/terrain/kilimanjaro-contours.svg` restyled as a night map: contours in
`oklch(0.78 0.03 280 / 0.25)` (index lines 0.45), walked routes in `--route` at 2 px, drive
legs hidden, camps as `--headlamp` dots, Uhuru labelled. The title card and buttons sit on
it as in the hero. Chapters are not shown; the route list below carries the same content.

**Ground without scrubbing.** Each section takes a fixed ground: stage night, route list
apricot, frames morning, enquiry and footer day; edges are straight, no blended bands. The
ink is chosen per section. With reduced motion (but a capable device) the 3D may still show
as a single static dawn frame with all routes drawn and clickable, no camera moves.

## 12. Performance budget

| Item | Budget |
| --- | --- |
| LCP element | The hero still: a pre-rendered image of the hero frame (rendered at build time from the same scene with Playwright, AVIF, 1600w about 60 KB, 800w about 25 KB, `fetchpriority="high"`, `srcset`), or the h1 if text paints first. Never the canvas. |
| Fonts | Anybody latin "standard" and Commissioner latin, preloaded, `font-display: swap`, fallback faces with `size-adjust` so the swap does not shift layout. |
| Initial JS (gz) | at most 70 KB: React, router, page; no GSAP, no three. |
| Lazy stage chunk (gz) | three + R3F + drei pieces + GSAP/ScrollTrigger + scene code: at most 230 KB, loaded after `requestIdleCallback` when the stage qualifies and is within one screen. |
| Terrain data | 512 PNG 230 KB + `routes.json` 56 KB gz, fetched by the stage chunk; the 1024 PNG is not used here. |
| Images below the fold | AVIF/WebP from the build pipeline, `loading="lazy"`, width-limited (frames at most 1200w). |
| CLS | 0: the stage has fixed height, the canvas is absolutely positioned over the still. |
| TBT | Geometry built in a worker or in chunks of rows; first frame under 50 ms on a mid phone. |
| Lighthouse | 100 in all four categories on `/` and a route page, mobile and desktop, with the 3D allowed to load after the audit's idle point. Test on a Moto G-class throttle. |

## 13. Accessibility

- **Contrast through the shift.** Text is light on grounds with lightness up to 0.5 and dark
  above 0.6; no text is on screen while the ground is between those values (the quiet stretch
  at `P` 0.80-0.86). Approximate ratios: light ink on night 15:1, on violet 12:1, on rose 7:1;
  dark ink on apricot 8:1, on morning and day 14:1. White on the red primary button about
  5:1. Red routes on night and on apricot are graphics at 3:1 or more.
- **Text over the 3D.** The hero title and chapter text sit on the night terrain (dark) or
  the pale light-theme terrain; the dawn card sits over the sky only. Fog and edge fades keep
  the area behind bottom-left text calm.
- **Structure.** One h1 (the title card). Each chapter is an `article` with an h2; hidden
  chapters are `visibility: hidden` so they leave the tab order and the accessibility tree.
  The route list is the complete, ordered set of links. The canvas and the corner readouts are
  `aria-hidden`; everything they say is in text somewhere.
- **Motion.** Reduced motion gets the static stage (section 11). A "Choose a route" button
  jumps past the 8 screens of the climb; the clock and "Route 3 of 7" show where you are.
- **Touch.** All targets 44 px or more; the bottom chapter card leaves the canvas above it for
  scrolling; taps on the canvas only act on drawn routes.
- **RTL.** Corner readouts and cards use logical positions; the mountain, the drawing order
  and the theme switch are not mirrored.

## 14. Library picks

From `docs/conventions.md` and `pick-ui-library`:

- **GSAP + ScrollTrigger** (in the stack): the stage pin and the scrubbed DOM timeline.
- **React Three Fiber + drei** (in the stack): the scene; drei for `PerformanceMonitor` only.
- **shadcn on Base UI** (in the stack): Dialog for the phone enquiry sheet, Select for route
  and month, ToggleGroup for group size, the language panel.
- **Phosphor** (in the stack): WhatsApp logo, envelope, globe, arrow, sun, moon.
- **Ask before adding:** NumberFlow (pick-ui-library's pick for animated numbers) for the
  altitude readout and the price when the group size changes;
  `@fontsource-variable/anybody`, `@fontsource-variable/commissioner` and the Noto families
  for the scripts above.

## 15. Risks and decisions for Noel

**Risks.**

- **A dark first screen for a holiday company.** Some visitors expect sun and smiling
  summit photos. The page earns the dark by turning to dawn, but the first impression is
  night. The light theme ("the morning after") answers this for people whose OS is light.
- **A long pinned scroll.** Eight to nine screens of climb can feel like being held. The skip
  button, the visible clock and the fast scrubbing keep it bearable; analytics should tell us
  whether people reach the route list.
- **The clock is a story, not a schedule.** Times are from Maua's own Lemosho text and differ
  per route (Marangu and Rongai summit from Kibo Hut via Gilman's Point). The labels say
  "around"; the route pages give the real day plans.
- **Text over a live render.** Legibility depends on the camera framing at every width; each
  breakpoint needs checking in both themes before launch.
- **Anybody has no Cyrillic.** Russian and Ukrainian titles fall back to Commissioner.
- **Few night photographs.** We have none of the headlamp procession itself; the 3D carries
  it. A real summit-night photo from Maua's guides would be worth more than any effect.

**Decisions.**

1. Should the site's default follow the OS (the convention) even though this direction is
   built night-first? Recommendation: follow the OS; the light theme stands on its own.
2. "From" prices use the lowest listed tier (6+). The 7-day Lemosho's USD 1,700 looks like a
   typo (`content/SCRAPE-NOTES.md`); confirm before it becomes the headline Lemosho price.
3. Wordmark: the comp uses the name in Anybody; the existing logo (antelope in a green ring)
   would need redrawing to sit on a night ground. Keep, redraw or retire it?
4. Ask Maua for summit-night photos and permission to name guides in captions.
