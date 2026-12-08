# Product

<!-- impeccable:product-schema 1 -->

Written 2026-12-08 from the brief, `docs/conventions.md` and the scrape of the current site
(`content/`). Noel was not available to interview; facts marked *(inferred)* come from the
brief or the scrape and need his confirmation.

## Platform

web

## Users

**Climbers (the main audience).** International visitors, mostly from Europe and North
America, planning one big trip months ahead *(inferred from the brief; no analytics seen)*.
Many have never been at altitude. They arrive from a search ("Kilimanjaro Lemosho 8 days",
"best route Kilimanjaro") or a recommendation, on a phone first and a laptop later when the
money is real. They compare three to six operators in open tabs. Their job:

1. Pick a route and a length they can actually finish (days, altitude profile, scenery, crowd).
2. Decide whether this small Moshi company is safe and honest enough to trust with their
   life on summit night and a four-figure deposit sent by bank transfer.
3. Ask about a date and a group size, and get a human answer fast.

**Safari travellers.** Often the same people adding three to eight days after the climb, plus
some who come only for the parks (Tarangire, Ngorongoro, Serengeti, Lake Natron). They decide
on days, comfort level and animals, and also book by enquiry.

**Smaller groups:** day-trippers already in Moshi (Materuni waterfalls, Chemka hot springs),
Mount Meru and Ol Doinyo Lengai trekkers, Zanzibar add-ons, and people who want to join a
scheduled group departure.

## Product Purpose

The site turns a visitor who is comparing operators into an enquiry on WhatsApp or by email,
with the route, days, dates and group size already in the message. There is no online
payment: Maua agrees the itinerary, sends bank details, takes a 10 % deposit within two
weeks and the rest on arrival (`content/data/company.json`). Success is more and better
enquiries: fewer "how much?" messages, more "8-day Lemosho, 4 people, first week of
February".

## Positioning

Maua is a locally owned company in Moshi, at the foot of the mountain, run by Jackson Charles,
who started as a porter, became a camp manager and then a guide. The guides in the photos are
the people who will walk with you: Justine, Omary, Fadhil (spelling to confirm). The name is
Swahili for "flower". A Nairobi or London reseller cannot truthfully say any of that.

The new site can show something the competition does not: every route as a real line on a
real model of the mountain, drawn from open elevation data and OpenStreetMap
(`public/terrain/`), so a visitor sees where Lemosho starts, where it meets Machame, and why
the Barranco Wall is on day four.

## Operating Context

- Enquiries go to Maua's WhatsApp (+255 764 572 961) and info@mauaadventures.com; a US number
  (+1 425 503 8886) exists too. Decision taken: the booking button opens a prefilled WhatsApp
  message or email; no form data touches our server.
- Prices are per person in USD, tiered by group size (solo, 2-3, 4-5, 6+), and include park
  fees, rescue fees, VAT and two Moshi hotel nights.
- Climbs start in Moshi: airport pickup, briefing and gear check, then the drive to the gate.
- 20 languages planned (Hashi's list), English first; Arabic is RTL.
- Lighthouse 100 on every page is a hard requirement; pages are prerendered on Vercel.

## Capabilities and Constraints

- Kilimanjaro: 7 routes in 10 variants (Lemosho 7/8, Machame 6/7, Marangu 5, Rongai 7,
  Shira 7, Umbwe 6, Northern Circuit 8/9), each with a day-by-day itinerary, price tiers,
  inclusions and exclusions (`content/data/kilimanjaro-routes.json`).
- Also: Mount Meru (3 and 4 days), Ol Doinyo Lengai (3 days, 5 with safari), seven safaris
  (2 to 8 days), four day trips, Zanzibar stays, group departures.
- Stack (from `docs/conventions.md`): TanStack Start, React 19, Tailwind 4 with OKLCH theme
  tokens, shadcn on Base UI, Paraglide, GSAP with ScrollTrigger, React Three Fiber and drei,
  Phosphor icons, self-hosted fonts via `@fontsource-variable`, light and dark themes with a
  switch.
- The 3D scene is a progressive enhancement: a still loads first and is the LCP element; the
  canvas starts only without reduced motion or Save-Data, on real GPU hardware.
- Content is contradictory in places (prices, altitudes, tipping, copied itinerary days; see
  `content/SCRAPE-NOTES.md`). The design must not hard-code any of it.
- **Undecided:** whether there is a real enquiry form or only links; Swahili as a 21st
  language; online payments; review counts; licence numbers (TALA, KATO/KPAP); a new or
  redrawn logo.

## Brand Commitments

- Name: Maua Adventures. "Maua" means flower.
- Existing logo (`public/media/original/new-logo-1.png`): a green spiky ring around an antelope
  head, "Maua" in orange, "Adventures" in black. It is low-resolution and has a heavy drop
  shadow; whether it is redrawn or replaced is Noel's and Maua's call.
- Voice *(inferred, to confirm with Maua)*: plain, warm and exact, the way a good guide briefs
  you the night before: what happens, how long it takes, what it costs, what can go wrong.
  First person plural ("we"), Tanzanian and proud of it without folklore. Swahili words only
  where they are the real names (Mti Mkubwa, pole pole, Uhuru, Kibo). No "unforgettable",
  "once-in-a-lifetime", "breathtaking", no fake urgency, no "best price guaranteed".

## Evidence on Hand

- 87 photos in `public/media/original/`. What is actually there:
  - Strong: a series shot by a professional camera on the mountain (`4e0a6284.jpg`
    registration at the gate, `4e0a6315.jpg` rainforest trail, 2000×3000, `4e0a6972-1.jpeg`
    climber on rock in cloud, `4e0a7253.jpg` climber writing a journal by a tent below snow,
    `4e0a6844-3.jpeg` packing); guides at work (`omari.jpg` guide pointing with Kibo behind,
    `maua-justine.jpeg`); Karanga Camp sign with the snow-covered south face (`mauar2.jpg`);
    safari: elephants under an acacia (`img-7767.jpg`), cheetah on a vehicle roof
    (`dsc-695.jpg`), elephants on grass (`dsc-7.jpg`), wildebeest (`wilderbeest.jpg`).
  - Many summit-sign group photos with the Maua banner (`maua26.jpg`, `mauad3.jpg`,
    `img-817.jpg`): proof that people summit with Maua, but repetitive and harsh in midday
    light. Use one or two, small, as evidence, never as a hero.
  - Partner hotel photos (budget/mid/luxury, Zanzibar): low quality, not Maua's own.
  - Two Unsplash images (`bailey-torres-…`, `humphrey-muleba-…`) and stock fitness/passport
    pictures (`r-4.jpeg`, `r-6.jpeg`): not Maua's; do not use as proof.
  - No clean, atmospheric photograph of Kibo by itself. The mountain has to be drawn: that is
    what the terrain data is for.
- Team: names, roles and short bios for seven people (`company.json`), portrait quality varies.
- Proof the site may state: company registration (No. 131414, 23 Nov 2016), office in Shanti
  Town, Moshi, partnership with the Vision Trust children's centre, inclusions per route.
- **Not on hand, must not be invented:** review counts or ratings (the old site says "Reviews
  5 Stars" with no numbers), summit success rates, licence numbers, testimonials, group
  departure availability, prices for day trips and Zanzibar.

## Product Principles

1. **Show the mountain, then the plan.** A route is a line on a mountain and a number of
   nights in a tent; show both before any adjective.
2. **Earn trust with specifics.** Names of guides, what is included down to the oxygen and
   oximeter, the deposit terms, the office address. Never a claim we cannot back.
3. **One step to a human.** Every route and safari ends in a prefilled WhatsApp or email
   message. The visitor never fills in a form twice or wonders who will read it.
4. **Fast on a bad connection.** Visitors read this on hotel Wi-Fi and roaming data, and Maua's
   own team reads it in Moshi. The page works and reads fully before any 3D or motion arrives.
5. **One truth per fact.** Prices, altitudes and day counts come from one data file; the
   design never hard-codes them.

## Accessibility & Inclusion

WCAG 2.2 AA. Keyboard and screen reader access to every route without the 3D scene (the
scene is never the only way to pick a route). Reduced motion respected everywhere. RTL for
Arabic, scripts with their own fonts for Hindi, Thai, Chinese, Japanese and Korean. Touch
targets of at least 44 px; works from 320 px wide. Copy that a non-native English reader
understands, because most of the 20 languages will start as translations.
