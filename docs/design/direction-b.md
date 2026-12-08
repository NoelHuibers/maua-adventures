# Direction B: Survey sheet

Comp: `docs/design/comps/direction-b.html` (open it in a browser; append `?theme=dark` or
`?static` to see the dark theme and the no-3D fallback). Screenshots:
`docs/design/comps/shots/direction-b-*.png`.

## 1. Name and idea

**Survey sheet.** The site is the topographic map a climber buys in Moshi: white map paper,
brown contours, blue ice, red trails, a grid and a legend, and the legend is how you choose a
route. Scrolling down climbs the mountain: each section is tinted by the vegetation zone it
stands for, from farmland green to glacier blue.

## 2. Why it fits Maua

- The headline idea of the new site (routes drawing themselves in red on the mountain) is a
  map idea. This direction makes the whole site a map, so the 3D scene is the climax of the
  world, not a gadget inside a travel template.
- PRODUCT.md: visitors compare operators and need to "pick a route they can finish". A map
  sheet is how climbers already make that decision; the contour lines, spot heights and gate
  names are facts, and facts are what earns trust for a small company that cannot yet show
  review counts or licence numbers.
- The terrain data we built (`public/terrain/`) is real: SRTM elevation, OpenStreetMap trails,
  contours every 100 m. The still in the first viewport is that data, not an illustration. No
  competitor's page can copy it without doing the same work.
- The photos we have are documentary and uneven (PRODUCT.md, Evidence on Hand). There is no
  clean hero photo of Kibo. This direction does not need one: the map leads, and the good
  documentary pictures (`4e0a6315.jpg` rainforest trail, `4e0a7253.jpg` journal by the tent,
  `omari.jpg` guide pointing at Kibo, `mauar2.jpg` Karanga Camp sign) sit in the zone sections
  they were taken in, captioned with place and altitude like the photos in a guidebook.
- The red of the trail overprint is the only strong colour, and it is also the colour of every
  action. One colour means "route" and "do this".

## 3. Direction contract

- **THESIS:** Kilimanjaro is chosen on a map, so the site is the map sheet: the legend is the
  route picker and the page climbs through the climate zones. It refuses the category default
  of a full-bleed summit photo, a slogan and three route cards.
- **OWN-WORLD:** Map-white paper, contour brown, glacier blue, red trail overprint, black
  neatline with 1 km ticks and a 5 km grid; zone tints (farm green, forest green, moorland
  ochre, alpine grey, ice blue) as section grounds. One family, Geologica: heavy tight sheet
  titles, spaced caps for regions, slanted blue for ice, tabular spot heights. Square 4 px
  corners, 1.5 px rules, no shadows except the theme switch.
- **STORY:** The visitor sees every route on the real mountain, learns where each one starts and
  what it costs from the legend, watches the routes draw one by one with camps and altitudes,
  then opens a route or sends a prefilled WhatsApp message.
- **FIRST VIEWPORT:** Desktop: a sheet margin column (30 %) with the title "Seven routes up
  Kilimanjaro. Pick one on the map." (60 px), one line of inclusions, the red WhatsApp button
  at y≈530, then the legend; the map face (neatline, coordinates, contours, red routes, place
  names) fills the other 70 %. Phone: title (44 px), lede, the map full-bleed at 290 px tall,
  the legend below, a docked WhatsApp bar at the bottom of the screen.
- **FORM:** Impeccable's pick, candidate 1 of 7, seed:9f6ba49c35b73a61.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish
  review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## 4. Raises and challenger verdicts

The roll dealt six catalog challengers. None beat the map on audience recognition or on
product clarity; three gave a discipline this direction now carries.

| Challenger | Verdict | What this direction took from it |
| --- | --- | --- |
| Live ASCII scene render | Declined | **Raise: tone by line density.** Relief is shown by contour lines (and, on the cross-section, by horizontal hatching every 100 m), never by gradients or soft shadows in the UI. |
| Oscilloscope signal bench | Declined | **Raise: one measured grid.** A 1 km tick / 5 km grid on the map, and the altitude ruler in the route stage, are the only measuring devices; layout aligns to them, and every number on screen is a measurement (metres, km, days, USD). |
| Tensegrity breathing column | Declined | **Raise: annotations pinned to nodes.** Every camp label hangs on a leader line from the exact point on the route; labels never float free. |
| Chromatophore skin language | Declined | One signal colour (red) for the active route and the action; kept already, nothing more to take. |
| Breton ornament program | Declined | A pattern-unit grammar has no reading for a map sheet; nothing taken. |
| Camcorder viewfinder HUD | Declined | Corner readouts would turn the map into a camera; nothing taken. |

## 5. Tokens

Colours are OKLCH and map to the project's token names (field / nueslify convention). The light
theme is the map on the table at the hotel in Moshi; the dark theme is the same map read by
headlamp in the tent: slate-green paper, warm contours, the red brighter.

### Colour

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` (paper) | `oklch(0.985 0.004 100)` | `oklch(0.19 0.015 160)` | Page and map paper |
| `--foreground` (ink) | `oklch(0.2 0.01 250)` | `oklch(0.93 0.01 90)` | Text, neatline, rules |
| `--card` | `oklch(0.985 0.004 100)` | `oklch(0.19 0.015 160)` | Route card in the stage (paper with a 1.5 px ink rule, no shadow) |
| `--muted` | `oklch(0.2 0.01 250 / 0.09)` | `oklch(0.93 0.01 90 / 0.07)` | Grid lines, row dividers, hover fill |
| `--muted-foreground` | `oklch(0.42 0.012 250)` | `oklch(0.76 0.012 90)` | Secondary text, coordinates |
| `--primary` | `oklch(0.56 0.22 27)` | `oklch(0.68 0.19 28)` | Buttons, current nav item (same as `--route`) |
| `--primary-foreground` | `oklch(0.99 0.005 27)` | `oklch(0.16 0.02 28)` | Text on red |
| `--accent` (glacier) | `oklch(0.55 0.11 235)` | `oklch(0.74 0.09 230)` | Ice names, links in body copy |
| `--border` | `oklch(0.2 0.01 250 / 0.85)` | `oklch(0.93 0.01 90 / 0.7)` | 1.5 px rules, neatline |
| `--ring` | `oklch(0.55 0.11 235)` | `oklch(0.74 0.09 230)` | Focus outline, 2 px, offset 3 px |
| `--route` | `oklch(0.56 0.22 27)` | `oklch(0.68 0.19 28)` | Trail overprint, active route |
| `--route-muted` | `oklch(0.56 0.22 27 / 0.32)` | `oklch(0.68 0.19 28 / 0.35)` | Routes already drawn |
| `--contour` | `oklch(0.52 0.08 55)` | `oklch(0.6 0.06 60)` | 100 m contours |
| `--contour-index` | `oklch(0.45 0.085 55)` | `oklch(0.7 0.065 60)` | 500 m contours |
| `--zone-cultivation` | `oklch(0.95 0.03 125)` | `oklch(0.21 0.022 130)` | 800–1,800 m |
| `--zone-forest` | `oklch(0.93 0.045 140)` | `oklch(0.22 0.03 150)` | 1,800–2,800 m |
| `--zone-moorland` | `oklch(0.93 0.05 85)` | `oklch(0.23 0.03 80)` | 2,800–4,000 m |
| `--zone-desert` | `oklch(0.92 0.01 60)` | `oklch(0.22 0.008 60)` | 4,000–5,000 m |
| `--zone-ice` | `oklch(0.95 0.025 230)` | `oklch(0.24 0.025 235)` | above 5,000 m |
| `--model-side` / `--model-base` | `oklch(0.9 0.008 90)` / `oklch(0.82 0.01 90)` | `oklch(0.27 0.014 160)` / `oklch(0.15 0.012 160)` | Sides of the 3D relief model |

Contrast (WCAG 2, computed from these OKLCH values): ink on paper 17.3:1 light, 15.0:1 dark;
muted text on paper 8.1:1 light, 8.6:1 dark; red on paper 5.0:1 light, 5.9:1 dark (passes AA
for all text sizes); `--primary-foreground` on red 5.1:1 light, 6.2:1 dark; glacier blue on
paper 4.6:1 light, 8.1:1 dark. Ink on the zone tints stays above 13:1 and muted text above
6.8:1, because the tints are near-white (light) or near-black (dark). Glacier names are
decoration on the map; the same names also exist as text.

Text selection uses `--route` on `--primary-foreground`; scrollbars and the caret take
`--foreground`; the theme switch uses the field tokens below.

### Type

One family: **Geologica** (`@fontsource-variable/geologica`, OFL; subsets Latin, Latin-ext,
Cyrillic, Greek, Vietnamese; axes `wght` 100–900, `slnt` −12–0, `CRSV`, `SHRP`).
Self-hosted, `font-display: swap`, preload only the Latin `wght` file (about 48 KB with all
axes; about 25 KB for `wght` alone). One family covers 13 of the 20 locales (en, de, fr, it,
es, pt, nl, pl, tr, id, ru, uk, vi).

| Role | Size (clamp) | Weight / axes | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Sheet title (h1) | `clamp(34px, 9.4vw, 44px)` phones, `clamp(44px, 3.7vw, 60px)` from 1024 px | 850, `SHRP` 100 | 0.98 | −0.035em |
| Route name in the stage | `clamp(30px, 8vw, 56px)` | 850, `SHRP` 100 | 0.95 | −0.035em |
| Section heading (h2) | `clamp(22px, 3vw, 34px)` | 800, `SHRP` 100 | 1.1 | −0.025em |
| Legend entry | 17–18 px | 650 | 1.3 | −0.01em |
| Body | 16 px (lede 16–18 px) | 400 / 600 for the key fact | 1.55 | 0 |
| Small / captions | 12–13 px | 400 | 1.4 | 0 |
| Map: region names | 17 px map units (26 for KIBO) | 600–750 | – | 0.42–0.5em (spaced caps, the map convention) |
| Map: ice and water | 12.5 px map units | 500, `slnt` −12 (oblique) | – | 0.04em |
| Map: spot heights, coordinates, all numbers | as context | `font-variant-numeric: tabular-nums lining-nums` | – | 0 |

No italic display serif, no monospace. Spaced caps appear only on the map, as map lettering.
Measure 38–60ch for prose.

**Other scripts** (one stylesheet per script, linked only on that locale's pages, put first in
the stack with `html[lang]`):

| Locales | Font | Note |
| --- | --- | --- |
| `ar` | Noto Kufi Arabic for headings, Noto Sans Arabic for text | RTL; drop the heading tracking to 0, Arabic has no spaced caps; map lettering stays Latin (place names are not translated) |
| `zh`, `zh-Hant` | Noto Sans SC / Noto Sans TC | Line height 1.7 for body; headings 700 not 850 |
| `ja` | Noto Sans JP | as above |
| `ko` | Noto Sans KR | as above |
| `th` | Noto Sans Thai | line height 1.75 (tone marks) |
| `hi` | Noto Sans Devanagari | line height 1.7 |
| `vi`, `ru`, `uk` | Geologica covers them | check that German, Russian and Vietnamese titles still fit in three lines in the 30 % column |

### Space, shape, texture

- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96. Page margin 16 px (phones), 32 px
  (tablet), 48 px (desktop). More space above a heading than below.
- Radii: 4 px for cards and panels (a cut map panel), 6 px for buttons, 26 px pill for the route
  switcher. Nothing rounder.
- Rules: 1.5 px ink for structure (header base, neatline, sheet margin), 1 px muted for rows.
- Grain: none on the UI. The texture of this world is the contour line; adding paper noise would
  be the "cream paper" costume this direction avoids.
- Shadows: none, except the theme switch's own tokens.
- Focus ring: 2 px `--ring` outline, 3 px offset, 2 px radius; on the map, a focused route's
  line thickens to 3.6 px like hover.
- Theme switch (field's component, these values): track `oklch(0.93 0.008 100)` / dark
  `oklch(0.25 0.015 160)`, thumb `oklch(0.995 0.003 100)` / `oklch(0.36 0.015 160)`, edge
  `--border` at 25 %, inset track shadow `0 1px 2px oklch(0 0 0 / 0.12)`, contact shadow
  `0 1px 2px oklch(0 0 0 / 0.25)`, 200 ms `cubic-bezier(0.34, 1.45, 0.64, 1)`.

## 6. Motion

Principles:

1. **Motion is drawing.** The only big motion is a line being drawn: routes on the map, routes on
   the model, the profile's skyline. Nothing slides in from the side, nothing bounces.
2. **Content is there at load.** Text and the map are visible in the first frame; motion only
   adds the line work on top. With reduced motion everything is simply drawn.
3. **Scroll is altitude.** Scroll position maps to a place on a route and to an altitude; the
   section tint follows the altitude of the line being drawn.
4. Easing: `expo.out` (≈ `cubic-bezier(0.16, 1, 0.3, 1)`) for UI changes, 300–450 ms; scrubbed
   timelines are linear with `scrub: 0.6`.

Home page choreography (GSAP 3.15 + ScrollTrigger, loaded after first paint):

| # | Element | Trigger | Animation |
| --- | --- | --- | --- |
| 1 | Hero map routes | page load, after fonts (`document.fonts.ready`), not scroll | Each route's `path.walk` animates `stroke-dashoffset` from its length to 0, 1.4 s, `power2.inOut`, staggered 0.12 s in the draw order of `routes.json`. Contours and lettering are static. Skipped if the visitor scrolled before it starts. |
| 2 | Legend hover/focus | pointer / focus | Matching route goes 2.6 → 3.6 px, others fade to 18 % opacity, 250 ms CSS transition. Works without GSAP. |
| 3 | Cross-section skyline | `trigger: .section-band, start: "top 75%", end: "top 25%", scrub: 0.6` | Skyline `stroke-dashoffset` length → 0; zone bands `clip-path: inset(0 100% 0 0)` → `inset(0)` together; zone keys fade 0 → 1 at the end. |
| 4 | Route stage | `trigger: #stage, start: "top top", end: "+=" + 7 × 85% (phones 70%), pin: true, scrub: 0.6` | Progress 0–1 is split into seven equal parts, one per route in draw order. In each part, the first 78 % draws the route (`reveal(t)` on the tube), the last 22 % holds it so the visitor can read the card and labels. |
| 4a | Route card | when the active route changes | Children `fromTo({opacity: 0, y: 8}, {opacity: 1, y: 0, duration: 0.45, ease: "expo.out", stagger: 0.03})`. |
| 4b | Camp labels | each frame of 4 | A label (name + altitude) appears with its leader line when the drawing head passes its camp; earlier labels stay. |
| 4c | Stage tint | each frame of 4 | `data-zone` set from the head's altitude; background-color CSS transition 600 ms `expo.out`. |
| 4d | Altitude ruler | each frame of 4 | Red mark moves to the head's altitude; readout rounds to 10 m. |
| 4e | Route switcher | click | Smooth-scrolls to that route's hold point (`st.start + (st.end - st.start) × (i + 0.78) / 7`). |
| 5 | Docked WhatsApp bar (phones) | `trigger: #stage, start: "top bottom", end: st.end + innerHeight, toggleClass "away"` | Slides out while the stage is on screen (the card has its own button), back after. |

Phones: same timeline, shorter pin (70 % per route), fewer labels (gates, Barafu / Kibo Hut /
School Hut, Uhuru), the ruler collapses to a one-line altitude readout under the switcher. RTL:
the stage is not mirrored; the card and ruler swap sides through logical properties.

## 7. The 3D mountain

**What it is.** A painted plaster survey model on the table: the heightmap as a solid block
with straight cut sides, hypsometric tints by altitude, contour lines painted on, lit from the
north-west. It is the same object as the map, raised.

- **Geometry:** `public/terrain/kilimanjaro-512.png` (desktop) decoded on the CPU (see
  `kilimanjaro.json` for the decode), a 256 × 192 vertex grid (every second pixel, 49 k
  vertices); phones and weak GPUs 128 × 96. Vertical exaggeration 2.4. Side walls from the
  border vertices down to a base 0.18 units below the lowest point, coloured `--model-side`
  (south face, toward the camera) and `--model-base` (the others).
- **Material:** one `ShaderMaterial` (in R3F: `<shaderMaterial>`), WebGL 2:
  - Tint ramp by elevation (light): farmland `#e3e8d6` → forest `#cddfc3` (1,700–1,900 m) →
    moorland `#eee2c0` (2,700–2,950 m) → alpine desert `#e2ddd4` (3,900–4,100 m) → snow `#ffffff`
    (5,000–5,300 m). Dark: the same ramp at 42 % mixed with `#121716`.
  - Diffuse light from the north-west, 45° up (`normalize(-1, 1.414, -1)`, the cartographic
    convention), shade range 0.56–1.06, no specular, no shadows (the relief carries the form).
  - Contours from the `elevation` attribute with `fwidth`: every 100 m at 30 % `--contour`,
    every 500 m at 60 % (`--contour-index` in dark at 16 % / 42 %), only above 1,300 m.
  - Colours come from the CSS tokens at runtime, so the theme switch repaints the model.
- **Camera:** perspective, 26° vertical FOV, from the south 8° west of due south, 34° above
  the horizon on desktop and 42° on phones. The distance is solved so the routes' part of the
  model (±4.4 × ±3.2 units desktop, ±3.4 × ±2.5 phones) fits the free part of the stage, then
  `setViewOffset` slides the model right of the card (desktop, 40–99 % of the width) or above
  the card (phones, 14–70 % of the height). The camera does not move during the scroll; the
  lines move.
- **Route drawing:** one tube per route (`radius 0.022`, 6 sides, CatmullRom centripetal over
  `routes.json` points, lifted 0.03 units), revealed by `setDrawRange` in proportion to scroll.
  Draw order = `order` in `routes.json`: Lemosho, Machame, Marangu, Shira, Rongai, Umbwe,
  Northern Circuit (seven groups; variants of one route share a line). The active route is
  `--route`; finished routes stay as `--route` at 38 % (28 % dark). A red dot with a paper ring
  marks the drawing head. Driven legs (Londorossi Gate to the trailhead) are not drawn in 3D.
- **Labels:** HTML, positioned each frame by projecting the camp's 3D point; a 1 px ink leader
  line from a paper-filled dot on the route to the label box (paper, 1 px ink rule, 3 px radius,
  name 12.5 px 600 + altitude 11.5 px tabular). Labelled camps: gates, Lava Tower, Barranco,
  Horombo, Kibo Hut, School Hut, Mawenzi Tarn, Barafu, Crater Camp, Uhuru Peak (Uhuru always,
  on a longer line). Labels are clamped inside the stage.
- **Interaction:** pointer over a route on the model highlights it and shows its name at the
  pointer (raycast against the tubes, desktop only); click or tap on the model opens the active
  route's page (`href` in `routes.json`); the card's day buttons open the variant pages. Every
  action exists as a normal link in the card and in the legend, so the canvas is never the only
  way.
- **Loading:** see section 12. The contour SVG is drawn in the stage first; the canvas fades in
  over it (800 ms) after the first frame renders, so there is never an empty stage.

## 8. Home page, section by section

| # | Section | Phone (360–430 px) | Desktop (≥ 1024 px) |
| --- | --- | --- | --- |
| 1 | Header (the sheet's top margin) | Logo mark + "Maua Adventures", globe button, theme switch, menu button; 60 px; 1.5 px rule below | Adds "Moshi, Tanzania", nav (Kilimanjaro, Safaris, Meru & Lengai, Day trips, About us; current item underlined in red), "EN" on the language button; 64 px |
| 2 | The sheet (hero) | Title, lede, map full-bleed (viewBox cropped to the routes, labels at 23 map units so they read at about 10 px), legend list (7 rows, ≥ 46 px), map notes; WhatsApp in a bar docked to the bottom of the screen | Margin column 30 %: title, lede, WhatsApp button + "or email" link, legend; map face 70 % with neatline, lat/long labels, 1 km ticks, 5 km grid, scale bar, place names; map notes under the face |
| 3 | Cross-section: "From coffee farms to glacier in five climate zones." | Heading, two lines, profile at 420 map units tall, zone key wraps to two lines | Profile across the full width, 250 units tall, zone key in one row |
| 4 | The routes (pinned stage) | Switcher strip on top (scrolls sideways), altitude readout, model in the upper 60 %, card at the bottom (name, days, km, price, day buttons, WhatsApp) | Ruler on the left, card left of centre, model right, switcher pill bottom right |
| 5 | Forest zone (forest tint): "Who walks with you" | Photo `omari.jpg` with caption "Omary Mduli, guide, on the Shira Plateau" (place to confirm), the guides' names and years from `company.json`, `4e0a6315.jpg` rainforest trail | Two-column: guides as a list with portraits at 120 px, the rainforest photo tall on the right |
| 6 | Moorland zone: "What the price covers" | The inclusions list from `kilimanjaro-routes.json` grouped (park and rescue fees; tents and mats; meals and water; oxygen and oximeter; crew wages as set by KINAPA/KIATO), then exclusions | Same in two columns, inclusions left, exclusions right, with `4e0a7253.jpg` (journal by the tent) |
| 7 | Alpine zone: "How booking works" | Four numbered steps (the numbers carry the sequence): message us → agree the itinerary → 10 % deposit by bank transfer within two weeks → rest on arrival; cancellation terms in one line, link to the full terms | Same as a horizontal sequence |
| 8 | Ice zone: Safaris, Meru, Lengai, day trips | One row per product family with days and "from" price where Maua has one (no prices invented for day trips) | Same, two columns, safari photos `img-7767.jpg`, `dsc-695.jpg` |
| 9 | Footer (the sheet's bottom margin) | Company, registration no., address, WhatsApp, email; data credits (Terrain Tiles, OpenStreetMap); legal links | Same in three columns |

## 9. Route detail page (`/kilimanjaro/lemosho-8-days`)

- **Top:** sheet title "Lemosho Route, 8 days" with the facts row (days on the mountain, days
  with arrival and departure, km walked from `routes.json`, highest camp, price from), the
  price-tier table (1 / 2–3 / 4–5 / 6+ climbers) and the enquiry block (section 10).
- **Map inset:** the contour SVG cropped to the route's bounding box (+2 km), only this route in
  red, the others at 15 %, camps as numbered dots (the numbers are the night: 1 = first night).
  Clicking a day in the itinerary highlights that leg on the map (legs from `routes.json`
  `legs[].startIndex`).
- **Altitude profile:** a hand-built SVG chart (not a library) from the route's `path`
  elevations against cumulative distance: x = km walked, y = metres, the line in `--route`,
  zone bands behind it, a dot and label per camp ("Night 3, Barranco Camp, 3,960 m"), the
  summit marked. "Climb high, sleep low" days (Lava Tower) are visible as a peak between two
  camps. Keyboard: the camps are a list of buttons under the chart; screen readers get the same
  list as a table (day, from, to, altitude, km, hours).
- **Day by day:** each itinerary day is a row: day number, from → to, distance, hours, meals,
  where you sleep (with altitude), the text. The current row tints with its zone colour.
- **Includes / excludes,** tipping guide (one policy, once Maua confirms which), FAQ excerpts
  for this route, other variants ("Also 7 days"), and the Moshi hotel nights.
- **Optional 3D:** a small model view of this route (same scene, camera framed on the route),
  only where the stage qualifies; the profile and map are the primary content.

## 10. Booking and enquiry flow

No server, no stored form data (decision 2 in `docs/conventions.md`).

1. On the route page the enquiry block asks for three things: **variant** (7 or 8 days,
   preselected), **month** (12 month buttons for the next 12 months plus "not sure"; an
   optional exact start date), **climbers** (stepper 1–12). As the number changes, the matching
   price tier lights up in the table and the block shows "USD 1,855 per person for 4–5
   climbers" (tiers from the data file).
2. Optional: name, and a free-text line ("anything else: diet, extra nights, safari after").
3. A **message preview** in a map-paper panel shows exactly what will be sent:
   "Hello Maua Adventures, I would like to climb the Lemosho Route (8 days) in February 2027,
   4 climbers. Name: … Anything else: …".
4. Two actions: **Send on WhatsApp** (red, primary) opens
   `https://wa.me/255764572961?text=<encoded message>`; **Send by email** opens
   `mailto:info@mauaadventures.com?subject=Lemosho 8 days, February 2027&body=<message>`.
   "Copy message" as a third, quiet option for people on a desktop without WhatsApp.
5. Under the actions, in plain words: who answers (Lilian, reservations), when (hours to be
   confirmed by Maua), what happens next (itinerary → bank details → 10 % deposit within two
   weeks → rest on arrival).

The home page's WhatsApp buttons send a shorter message ("Route: not sure yet. Month: .
Number of climbers: .") and the stage card's button names the route.

## 11. Reduced motion and low power

Stage choice follows Entwirren's `stage-choice.ts`: the canvas starts only when
`prefers-reduced-motion` is not `reduce`, `navigator.connection.saveData` is off, WebGL 2 is
available on hardware (reject `SwiftShader`/`llvmpipe` in `WEBGL_debug_renderer_info`), and the
device is not weak (`deviceMemory` ≥ 4 and `hardwareConcurrency` ≥ 4 when reported).

Otherwise (the comp's `?static`):

- The route stage is not pinned. It shows `public/terrain/kilimanjaro-contours.svg` styled
  with the theme tokens, all routes drawn, the legend under it as the route list. The page is
  complete; nothing is hidden behind motion.
- Hero routes are drawn from the start (no dash animation); the cross-section is static.
- Legend hover highlighting stays (it is a colour change, not motion).
- All CSS transitions are cut by the reduced-motion block (nueslify `styles.css`).

## 12. Performance budget

| Item | Budget | How |
| --- | --- | --- |
| LCP element | The hero title text (desktop and phones); the map SVG is second | Text is server-rendered; Geologica Latin `wght` preloaded, `font-display: swap`; the contour SVG is inline (110 KB raw, ≈43 KB compressed) so it paints with the HTML, not after a fetch |
| HTML + CSS (home) | ≤ 60 KB brotli | Inline SVG counted here; Tailwind output for one page is small |
| Initial JS | ≤ 70 KB brotli | React, router, theme and language switch only; no GSAP, no three in the entry chunk |
| GSAP + ScrollTrigger | ≈ 45 KB brotli, lazy | `import()` after `requestIdleCallback` once the page is interactive |
| 3D chunk (three, R3F, drei parts used, scene) | ≈ 190 KB brotli, lazy | `import()` only when the stage qualifies (section 11) and an `IntersectionObserver` sees the stage within one viewport; never on the critical path |
| Terrain data | 235 KB (`kilimanjaro-512.png`) + 55 KB compressed (`routes.json`, 253 KB raw) | Fetched with the 3D chunk; phones use the 512 file at half resolution; the 1024 file is not used in this direction |
| Images | Hero has none; later sections AVIF/WebP via `srcset`, `loading="lazy"`, ≤ 120 KB each at 2× | Resize the 6000 px originals at build time |
| Fonts | 1 file on first load (25 KB `wght` only, 48 KB with all axes) | Other scripts' fonts only on their locales |

Lighthouse 100 plan: no layout shift (the map's aspect ratio is fixed by its viewBox; the
stage has a fixed height), no render-blocking scripts, the canvas never becomes the LCP
element, total blocking time near zero because the 3D work starts after load and builds the
geometry in a worker (`OffscreenCanvas` is not needed; decode and mesh building move to a
worker, the GPU upload stays on the main thread in one frame). Test on Moto G Power profile in
CI (Playwright + Lighthouse CI) for the home and one route page.

## 13. Accessibility

- The map is an image with a text alternative ("Contour map of Kilimanjaro with the climbing
  routes in red"); the routes on it are also links, but the legend is the accessible route
  list: real `<a>` elements with name, days and price in their text.
- The 3D canvas is `aria-hidden`; the card next to it is an `aria-live="polite"` region, so a
  screen reader hears the route name and facts as the scroll changes the route. The switcher is
  a `<nav aria-label="Routes">` of buttons.
- Colour is never the only signal: the active legend row also thickens its line; the zone tints
  carry no meaning that is not written next to them (zone keys, altitude numbers).
- Touch targets ≥ 44 px (legend rows 46 px, buttons 48 px, switcher 40 px tall inside a 48 px
  bar on phones; raise to 44 px in the build).
- Focus: visible 2 px blue ring; the map's route links are reachable by keyboard after the
  legend (tab order: title, actions, legend, map).
- Map lettering in the SVG is presentational; place names that matter (gates, camps) are text
  in the legend, card and route pages.
- RTL: the sheet margin moves to the right (logical grid), the map is not mirrored, numbers
  stay left-to-right.
- Contrast: see section 5.

## 14. Library picks

From `pick-ui-library` and `docs/conventions.md`:

| Need | Pick | Why |
| --- | --- | --- |
| Buttons, dialogs (mobile menu, language panel), enquiry stepper, toggle | shadcn on Base UI (already in the stack) | Accessible primitives; restyled to this world (square 4–6 px corners, 1.5 px rules) |
| Scroll choreography | GSAP 3.15 + ScrollTrigger (in the stack) | Pinning and scrub; nothing else needed |
| 3D | three 0.187 + React Three Fiber 9 + drei 10 (in the stack) | Only drei's `useProgress`-free bits: `Html` is not used (labels are our own overlay for crisp text); `AdaptiveDpr` |
| Altitude profile on route pages | Hand-built SVG | The chart is one line, zone bands and labelled points; recharts (the list's pick for charts) would add ~100 KB for less control over the map look |
| Price change when the group size changes | Plain text | NumberFlow (the list's pick for animating numbers) is not worth a dependency for one number; **ask before adding** if Noel wants the digits to roll |
| "Message copied" feedback | Sonner | The list's pick for toasts; **ask before adding** (not in `docs/conventions.md`) |
| Icons | Phosphor (in the stack): Globe, Sun, Moon, WhatsappLogo, List | Bold in buttons, regular in lists |

## 15. Honest risks and what Noel must decide

Risks:

- **Familiar move.** Topographic maps are a common choice for mountain brands. This only works
  if the execution is exact: real data, map conventions done right (lettering, neatline, grid,
  scale), one red. A generic "contour lines as background texture" would sink it.
- **Quiet first impression.** There is no photograph in the first viewport. Some visitors expect
  a summit picture. The map is the proof, but it is less emotional than C ("Summit night") or
  A ("Kanga"). The zone sections below need the best photos to carry the feeling.
- **Map lettering is hand-placed.** Place names are positioned by hand for one crop; other crops
  (route pages) need their own placement or a simple collision rule.
- **3D cost on mid-range phones.** The model is light (49 k vertices, one draw call plus seven
  tubes), but SwiftShader-class devices must get the still; the stage-choice rules decide that.
- **Content contradictions show.** A map and a facts table make wrong numbers obvious: the 7-day
  Lemosho 6+ price (USD 1,700, cheaper than Machame) and the Northern Circuit 8 vs 9 days at the
  same price are on the legend. They need fixing in the data before launch.

Decisions for Noel:

1. Is a map-first home page (no hero photograph) right for Maua's visitors?
2. Logo: the current antelope-and-ring logo does not fit any of the three directions at small
   sizes; redraw it, or use a wordmark with a small mark (the comp uses a placeholder mark).
3. Prices: confirm the tiers and fix the flagged ones; decide whether the legend shows the 6+
   price ("from") or the price for two.
4. Route URLs: `routes.json` uses `/kilimanjaro/lemosho-8-days`; confirm the pattern (old URLs
   redirect).
5. Which photos may be used, and where each was taken (captions name place and altitude in this
   direction).
6. Whether the hero's route lines should animate on load at all, or simply be there.
