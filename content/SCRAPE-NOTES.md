# Scrape notes: mauaadventures.com

Scraped 2026-12-08 with curl and a stdlib Python crawler. Everything in `content/` and `public/media/original/` comes from this crawl. Treat the live site as the source for wording and prices only; much of it is wrong or copied (details below).

## What was crawled

- Start points: `/`, every menu link, `robots.txt` (404), `sitemap.xml` (404; also `sitemap_index.xml`, `wp-sitemap.xml`, `/sitemap` are 404).
- Every internal `href` was followed until no new pages appeared: **56 URLs returned HTML** (53 distinct pages, `/index.php` which is identical to `/`, and 2 stale `.html` copies); **17 internal links are 404**.
- Extra discovery: `https://mauaadventures.com/project.mobirise` (the Mobirise project file, 7.3 MB, last modified 2025-02-04) is publicly downloadable. It lists 71 pages. Three of them are live but not linked anywhere: `budget-hotels.php`, `mid-range-hotels.php`, `luxury-hotels.php` (the server redirects `x.php` to `/x`, which serves the page). The rest of its extra pages are 2023/2024 join-group date pages that no longer exist.
- `https://mauaadventures.com/assets/images/` (and `/assets/`) has **directory listing switched on**: 176 image files, 151 MB, plus `hashes.json` and `htaccess`.
- In total **56 distinct pages** (53 linked + 3 orphans). **59 files** were written to `content/pages/`: 56 pages, 2 stale `.html` duplicates (`*--html-variant.md`) and `_site-chrome.md` (shared menu and footer). `/index.php` is recorded as an alternate URL of `home.md`.

### Site structure (main menu)

- **MT. KILIMANJARO**: Climbing routes (`mount-kilimanjaro.php`, 9 route cards → 10 route pages), Climbing FAQ (`faqs.php`), "Packaging list" (`kilimanjaro-packing-list.php`), Climbing Preparations (hub with 6 sub-pages).
- **OTHER TREKS**: Mount Meru (3 and 4 days), Mt. Oldonyo Lengai (3-day trek, 5-day trek + safari). Ngorongoro Conservation Area trekking is linked from the home page only.
- **SAFARI**: `wildlife-safari-routes.php` with 8 itineraries (2, 3, 4, 5, 6, 7, 8 days + the Lengai combo) and a "4 types of safaris" page.
- **DAY TRIP**: Chemka Hot Springs, Materuni Waterfalls, Tarangire, Ngorongoro Crater.
- **ZANZIBAR**: Zanzibar holiday info page, B-kite (kitesurf partner), Deluxe Zanzibar beach apartments (partner).
- **GET TO KNOW**: About us, Our team (anchor), Terms & Conditions, Travelling documents, Wildlife safari package, Community support, Contact us (**broken link**: `contact us.php` with a space → 404, on every page).
- **JOIN TRIP**: `mount-kilimanjaro-join-group.php` (table of 18 departure dates).
- Footer: logo, "Top selling routes" (7-day Machame, 8-day Lemosho, Lengai 5-day, 6-day Serengeti, Materuni, Zanzibar), address, two phone numbers, email, "Map us", "© Copyright 2023".
- Every page also has: Tawk.to chat, a floating WhatsApp button (+255 764 572 961, opens automatically after 60 s), GA4.

## All pages

### Home & company

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [home](pages/home.md) | / | Maua Adventures / Travel and Tours in Tanzania | 1 | 747 | live |
| [about-us](pages/about-us.md) | /about-us.php | About us / Maua Adventures | 0 | 826 | live |
| [contact-us](pages/contact-us.md) | /contact-us.php | Contact us / Maua Adventures | 0 | 135 | live |
| [education](pages/education.md) | /education.php | Community Development Support / Maua Adventures | 2 | 264 | live |
| [terms-conditions](pages/terms-conditions.md) | /terms-conditions.php | Terms & Conditions / Maua Adventures | 0 | 281 | live |

### Kilimanjaro

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [mount-kilimanjaro](pages/mount-kilimanjaro.md) | /mount-kilimanjaro.php | Mount Kilimanjaro Routes / Maua Adventures | 0 | 553 | live |
| [eight-days-lemosho-route](pages/eight-days-lemosho-route.md) | /eight-days-lemosho-route.php | 8 Days Lemosho Route / Maua Adventures | 1 | 1883 | live |
| [8-days-lemosho-route](pages/8-days-lemosho-route.md) | /8-days-lemosho-route.php | 8 Days Lemosho Route / Maua Adventures | 1 | 1731 | duplicate of eight-days-lemosho-route.php |
| [seven-days-lemosho-route](pages/seven-days-lemosho-route.md) | /seven-days-lemosho-route.php | 7 Days Lemosho Route / Maua Adventures | 1 | 1797 | live |
| [seven-days-machame-route](pages/seven-days-machame-route.md) | /seven-days-machame-route.php | 7 Days Machame Route / Maua Adventures | 1 | 1679 | live |
| [six-days-machame-route](pages/six-days-machame-route.md) | /six-days-machame-route.php | 6 Days Machame Route / Maua Adventures | 1 | 1569 | live |
| [five-days-marangu-route](pages/five-days-marangu-route.md) | /five-days-marangu-route.php | 5 Days Marangu Route / Maua Adventures | 1 | 1457 | live |
| [seven-days-rongai-route](pages/seven-days-rongai-route.md) | /seven-days-rongai-route.php | 7 Days Rongai Route / Maua Adventures | 1 | 1646 | live |
| [seven-days-shira-route](pages/seven-days-shira-route.md) | /seven-days-shira-route.php | 7 Days Shira Route / Maua Adventures | 1 | 1831 | live |
| [six-days-umbwe-route](pages/six-days-umbwe-route.md) | /six-days-umbwe-route.php | 6 Days Umbwe Route / Maua Adventures | 1 | 1836 | live |
| [eight-days-northern-circuit](pages/eight-days-northern-circuit.md) | /eight-days-northern-circuit.php | 8 Days Northern Circuit / Maua Adventures | 1 | 2223 | live |
| [nine-days-northern-circuit](pages/nine-days-northern-circuit.md) | /nine-days-northern-circuit.php | 9 Days Northern Circuit / Maua Adventures | 1 | 2248 | live |
| [mount-kilimanjaro-join-group](pages/mount-kilimanjaro-join-group.md) | /mount-kilimanjaro-join-group.php | Mount kilimanjaro Join group / Maua Adventures | 2 | 317 | live |
| [9-december-2026-route-lemosho](pages/9-december-2026-route-lemosho.md) | /9-december-2026-Route-lemosho.php | Date : 9 december 2026 Route : lemosho Number of days : 8 | 0 | 89 | live |
| [16-december-2026-route-machame](pages/16-december-2026-route-machame.md) | /16-december-2026-Route-machame.php | Date 16 december 2026 Route : machame Number of days : 7 | 0 | 89 | live |

### Kilimanjaro info

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [faqs](pages/faqs.md) | /faqs.php | Faqs / Maua Adventures | 2 | 1945 | live |
| [kilimanjaro-packing-list](pages/kilimanjaro-packing-list.md) | /kilimanjaro-packing-list.php | Kilimanjaro Packing List / Maua Adventures | 2 | 500 | live |
| [mount-kilimanjaro-climbing-preperations](pages/mount-kilimanjaro-climbing-preperations.md) | /mount-kilimanjaro-climbing-preperations.php | Mount Kilimanjaro Climbing Preperations / Maua Adventures | 0 | 459 | live |
| [when-to-go-to-mount-kilimanjaro](pages/when-to-go-to-mount-kilimanjaro.md) | /when-to-go-to-mount-kilimanjaro.php | When to climb Mount Kilimanjaro / Maua Adventures | 0 | 166 | live |
| [which-mount-kilimanjaro-route](pages/which-mount-kilimanjaro-route.md) | /which-mount-kilimanjaro-route.php | Which Mount Kilimanjaro Route / Maua Adventures | 0 | 469 | live |
| [how-many-days-to-climb-kilimanjaro](pages/how-many-days-to-climb-kilimanjaro.md) | /how-many-days-to-climb-kilimanjaro.php | How many days to climb Mount Kilimanjaro / Maua Adventures | 0 | 228 | live |
| [mount-kilimanjaro-gear-list](pages/mount-kilimanjaro-gear-list.md) | /mount-kilimanjaro-gear-list.php | Mount Kilimanjaro climbing gear list / Maua Adventures | 0 | 328 | live |
| [mount-kilimanjaro-physical-training](pages/mount-kilimanjaro-physical-training.md) | /mount-kilimanjaro-physical-training.php | Mount Kilimanjaro Physical training / Maua Adventures | 0 | 622 | live |
| [travelling-document](pages/travelling-document.md) | /travelling-document.php | Travelling Documents / Maua Adventures | 0 | 198 | live |

### Other treks

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [mount-meru-routes](pages/mount-meru-routes.md) | /mount-meru-routes.php | Mount Meru Routes / Maua Adventures | 0 | 201 | live |
| [three-days-mount-meru](pages/three-days-mount-meru.md) | /three-days-mount-meru.php | 3 Days Mount meru / Maua Adventures | 2 | 349 | live |
| [four-days-mount-meru](pages/four-days-mount-meru.md) | /four-days-mount-meru.php | 4 Days Mount meru / Maua Adventures | 2 | 790 | live |
| [oldonyo-lengai](pages/oldonyo-lengai.md) | /oldonyo-lengai.php | Oldonyo Lengai / Maua Adventures | 0 | 253 | live |
| [oldonyo-lengai-three-days-trek](pages/oldonyo-lengai-three-days-trek.md) | /oldonyo-lengai-three-days-trek.php | Oldonyo Lengai 3 Days trek / Maua Adventures | 2 | 1194 | live |
| [oldonyo-lengai-three-days-trek--html-variant](pages/oldonyo-lengai-three-days-trek--html-variant.md) | /oldonyo-lengai-three-days-trek.html | Oldonyo Lengai 3 Days trek / Maua Adventures | 2 | 1194 | duplicate/stale .html variant of the .php page |
| [ol-doinyo-lengai-trek-wildlife-safari-five-days-four-nights](pages/ol-doinyo-lengai-trek-wildlife-safari-five-days-four-nights.md) | /ol-doinyo-lengai-trek-wildlife-safari-five-days-four-nights.php | Ol Doinyo Lengai Trek with Wildlife Safari 5 days / Maua Adventures | 2 | 1637 | live |
| [ngorongoro-conservation-area-trekking](pages/ngorongoro-conservation-area-trekking.md) | /ngorongoro-conservation-area-trekking.php | Ngorongoro Conservation Area trekking / Maua Adventures | 2 | 325 | live |

### Safari

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [wildlife-safari-routes](pages/wildlife-safari-routes.md) | /wildlife-safari-routes.php | Wildlife Safari Routes / Maua Adventures | 0 | 276 | live |
| [wildlife-safari-routes--html-variant](pages/wildlife-safari-routes--html-variant.md) | /wildlife-safari-routes.html | Wildlife Safari Routes / Maua Adventures | 0 | 219 | duplicate/stale .html variant of the .php page |
| [4-types-of-wildlife-safaris-we-organize](pages/4-types-of-wildlife-safaris-we-organize.md) | /4-types-of-wildlife-safaris-we-organize.php | 4 types of wildlife safaris we organize / Maua Adventures | 2 | 346 | live |
| [two-days-itinerary](pages/two-days-itinerary.md) | /two-days-itinerary.php | 2 Days Itinerary / Maua Adventures | 2 | 634 | live |
| [three-days-itinerary](pages/three-days-itinerary.md) | /three-days-itinerary.php | 3 Days Itinerary / Maua Adventures | 2 | 863 | live |
| [four-days-itinerary](pages/four-days-itinerary.md) | /four-days-itinerary.php | 4 Days Itinerary / Maua Adventures | 2 | 924 | live |
| [five-days-itinerary](pages/five-days-itinerary.md) | /five-days-itinerary.php | 5 Days Itinerary / Maua Adventures | 2 | 1115 | live |
| [six-days-serengeti-migration](pages/six-days-serengeti-migration.md) | /six-days-serengeti-migration.php | 6 Days Serengeti Migration / Maua Adventures | 2 | 1282 | live |
| [seven-days-lake-natron-lake-manyara-itinerary](pages/seven-days-lake-natron-lake-manyara-itinerary.md) | /seven-days-lake-natron-lake-manyara-itinerary.php | 7 Days Lake Natron & Lake Manyara / Maua Adventures | 2 | 1421 | live |
| [eight-days-wildebeest-migration](pages/eight-days-wildebeest-migration.md) | /eight-days-wildebeest-migration.php | 8 Days Wildebeest Migration / Maua Adventures | 2 | 1652 | live |

### Day trips

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [day-trips](pages/day-trips.md) | /day-trips.php | Day trip routes / Maua Adventures | 0 | 94 | live |
| [chemka-hot-springs](pages/chemka-hot-springs.md) | /chemka-hot-springs.php | Chemka Hot Springs / Maua Adventures | 2 | 267 | live |
| [materuni-waterfalls](pages/materuni-waterfalls.md) | /materuni-waterfalls.php | Materuni Waterfalls / Maua Adventures | 2 | 403 | live |
| [tarangire-day-trip](pages/tarangire-day-trip.md) | /tarangire-day-trip.php | Tarangire Day Trip / Maua Adventures | 2 | 431 | live |
| [ngorongoro-crater-day-trip-itinerary](pages/ngorongoro-crater-day-trip-itinerary.md) | /ngorongoro-crater-day-trip-itinerary.php | Ngorongoro Crater Day Trip / Maua Adventures | 2 | 538 | live |

### Zanzibar

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [zanzibar-beach-holidays](pages/zanzibar-beach-holidays.md) | /zanzibar-beach-holidays.php | Zanzibar Beach Holidays / Maua Adventures | 2 | 1760 | live |
| [bkite-zanzibar](pages/bkite-zanzibar.md) | /bkite-zanzibar.php | Bkite Zanzibar / Maua Adventures | 2 | 355 | live |
| [deluxe-zanzibar-beach-apartments](pages/deluxe-zanzibar-beach-apartments.md) | /deluxe-zanzibar-beach-apartments.php | Deluxe Zanzibar: Beach Apartments / Maua Adventures | 2 | 228 | live |

### Orphan pages (not linked anywhere)

| Page | URL | Title | H1s | Words | Status |
|---|---|---|---|---|---|
| [budget-hotels](pages/budget-hotels.md) | /budget-hotels.php | Budget Hotels / Maua Adventures | 2 | 122 | orphan |
| [mid-range-hotels](pages/mid-range-hotels.md) | /mid-range-hotels.php | Mid-range Hotels / Maua Adventures | 2 | 263 | orphan |
| [luxury-hotels](pages/luxury-hotels.md) | /luxury-hotels.php | Luxury Hotels / Maua Adventures | 2 | 371 | orphan |

Per-page Markdown has frontmatter (`title`, `source_url`, `meta_description`, `h1`, `status`). Image references were rewritten to `/media/original/<file>` and relative links to absolute `https://mauaadventures.com/...` URLs (so broken links stay visible).

## Broken links and dead ends

- `contact us.php` (with a space) in the GET TO KNOW menu on every page → 404. The working page is `contact-us.php`.
- The two top-level menu items "MT. KILIMANJARO" and "OTHER TREKS" have `href="https://mobiri.se"` (the Mobirise site). Clicking them on a touch device without the dropdown can send the visitor to mobirise.com.
- Join group: 16 of 18 "Join now" links are 404 (file names with spaces and typos like `.ph.html`, non-breaking spaces). The two working date pages still say "2023" in their form field.
- `deluxezanzibar.com/rooms/ground_floor/`, `/first-floor/`, `/family-roomsecond-floor/` → 404 (partner site changed).
- Breadcrumbs on all safari and Lengai pages link to `wildlife-safari-routes.html`, a stale copy of the safari listing whose cards link to Kilimanjaro routes with Kilimanjaro photos. The 3-day Lengai price anchors point to `oldonyo-lengai-three-days-trek.html`, another stale copy.
- `mount-kilimanjaro.php`: the "8 Days Lemosho" card image links to `8-days-lemosho-route.php` (an older duplicate page without GA, Tawk or WhatsApp) while its button links to `eight-days-lemosho-route.php`; the "8 Days Northern Circuit" card title links to the 9-day page.
- JSON-LD logo `https://mauaadventures.com/logo.png` → 404.
- Home page "video" block opens a modal with an empty `<iframe>` (no video URL).
- FAQ: "please contact us under info@**mboni**adventures.com" (a different company).
- "How many days" page: "You can see the facts of Mount Kilimanjaro by click here" (no link). Travelling-documents page: "Please click Gear Rental" (no link, no rental page).
- External links that block bots (TripAdvisor, Trustpilot, travel.state.gov returned 403; Instagram redirects to login) could not be verified automatically.

## Contradictions and errors in content

### Prices

| Product | Where | Problem |
|---|---|---|
| Shira 7 days | Home "Starting $2,005" vs route page min USD 1,745 | Home teaser is wrong (or page is). |
| Machame 6 vs 7 days | Both pages USD 1,905 / 1,855 / 1,805 / 1,755 | Same price for one day less. |
| Lemosho 7 days | 6+ pax USD 1,700 | Cheaper per person than 6-day Machame for groups; tier jump 1,855 → 1,700 looks like a typo. |
| Shira 7 days | 2-3 pax and 4-5 pax both USD 1,900 | Identical tiers; whole table is identical to Umbwe 6 days. |
| Northern Circuit 8 vs 9 days | Both USD 2,355 / 2,155 / 2,055 / 2,005 | Same price; 8-day page's "PACKAGES" link goes to the 9-day page. |
| Ol Doinyo Lengai 3-day trek vs 5-day trek + safari | Both 1,716 / 1,636 / 1,496 / 1,268 (budget) and 2,116 / 1,956 / 1,816 / 1,588 | Identical prices for 3 and 5 days. |
| 7 Days Lake Natron safari | Price blocks labelled "5 Days Budget safari prices" | Copied labels. |
| 3 Days safari | Two rows both labelled "BASIC CAMPING SAFARI" | Second row is presumably mid-range. |
| 6 Days Serengeti Migration | Luxury 1 person USD 1,220 | Cheaper than 2-4 people (3,080). Typo. |
| Marangu | Prices without "p/p" | Others say p/p. |
| Tipping | Route pages guide $17-20, cook $12-15, porter $8-10; `8-days-lemosho-route.php` guide $15-20, cook $10-15; FAQ guide $20, cook $15, porter $7-10, safari guide/cook $20 | Three different tipping policies. |
| Day trips, Ngorongoro trekking, Zanzibar | No prices at all | Need prices from Maua. |
| Join group | No price, group size or spots left | Need data. |

### Itineraries (Kilimanjaro)

- **Umbwe 6 days**: Day 1 "Arrival" is the Northern Circuit's Londorossi → Mti Mkubwa text. The overview says Barranco → southern circuit → Barafu, but the itinerary goes Lava Tower → Arrow Glacier → **Western Breach** → Crater Camp. Day 6 descends to "Mweka (3100m)" / "Millennium camp (3100m)" and day 7 starts at Millennium Camp (3790m). "About 15 km" for Arrow Glacier → Crater is implausible.
- **Shira 7 days**: Day 1 is the same pasted Northern Circuit text; overview says first night at Simba Camp but day 2 goes to Shira 1 Camp; departure day empty.
- **Rongai 7 days**: Day 6 (Mawenzi Tarn → Kibo Hut) description is the Karanga → Barafu text ("walk to Barafu camp at 4640m").
- **Lemosho 7 days**: Day 7 heading "Kibo Hut to UHURU PEAK & down to Horombo Hut" (Marangu) over a Barafu → Millennium body.
- **Lemosho 8 days**: Day 3 ends at Shira 1 but distance/time (16.5 km, 9-11 h) are the Big Tree → Shira 2 figures; no "Day 1" label.
- **Machame 7 days**: "you are off on your 6 day trek"; days 5-6 missing altitudes.
- **Marangu 5 days**: overview "requires a minimum of 6 days"; walking times in the text (4-6 h, 5-6 h, 6 h) disagree with the duration fields (8-9 h, 7-8 h, 7-8 h).
- **Northern Circuit 9 days**: overview starts "The Lemosho Route is one of our preferred routes"; text "Day 1 of your 8 day adventure"; **day 5 is a pasted Barranco → Karanga day**, then day 6 starts at Moir again; summit day says descent "to School Hut ... to Horombo Hut" while heading says Millennium Camp.
- **Northern Circuit 8 days**: no arrival day; day 6 (3rd Cave → School Hut) carries the summit-night text; summit text says "14-16 hours on day eight" (it is day 7); different style and wording ("Most tour operators serve lunch here") suggests it was copied from another operator.
- Altitudes for the same camp differ between pages: Barranco 3,950 / 3,960 / 3,972 m; Millennium 3,790 / 3,827 / 3,950 / "3,100" m; Barafu 4,640 / 4,680 m; Moir 4,155 / 4,161 / 4,175 m; Third Cave 3,800 / 3,900 / 3,936 m; School Hut 4,717 / 4,750 m; Stella Point 5,730 / 5,739 m; Lava Tower 4,600 / 4,630 / 4,640 m; Shira 1 3,500 / 3,504 / 3,505 m. 3,936 m is given as 12,193 ft (should be ~12,913 ft).
- Join group lists Lemosho 9 days, Marangu 6 days and Umbwe 6-day departures. No 9-day Lemosho or 6-day Marangu product exists.

### Other content

- Safari page names count safari days but every itinerary adds an arrival day ("2 Days Itinerary" has 3 numbered days, "7 Days" has 8). The 8-day migration merges "Day 5 & 6". The 6-day Serengeti page has no arrival day and starts "from the Office in Arusha" (Maua is in Moshi).
- The 6-day Serengeti itinerary names public campsites only, yet mid-range/luxury prices are offered.
- Lengai pages: price block says "mid-range and luxury safari" for a camping trek; inclusions are the generic safari list (Ngorongoro Crater fees on a Natron trek).
- Ngorongoro day trip: 06:00-16:00 from Moshi is not feasible (~4.5 h drive each way); lunch "around 01AM"; crater depth 600 m and 700 m. Tarangire is "third largest" (3-day page) and "fifth largest" (day trip).
- When to climb: FAQ says Aug-Oct is best and June is quiet; the preparation page says Jan-Mar and Jun-Oct, with Jan-Mar quieter, and lists March as both "best" and "wettest".
- Success-rate claims contradict each other: "which route" page says 90% of tent-route climbers summit; "how many days" page calls 80%+ claims "fake sales statistics".
- About us: Managing Director has "over seven years" of experience while the FAQ claims an 18-year, 200-climb guide. Emmanuel Magoma's bio is a copy of Chrispin's. "Fadhir Hamza" vs photo file `fadhil.jpeg`.
- About us meta description is Zanzibar text; 4-day Meru meta description is the 3-day text; safari pages share one generic description.
- Instagram: site links `instagram.com/mauaadventurestz`, JSON-LD says `instagram.com/mauaadventures`.
- Partner pages (B-kite, Luxury Hotels) are written in the partner's own voice ("our old school van", "We are extremely please to present our new product").
- Footer says "© Copyright 2023".
- Packing list menu item is "Packaging list"; URL and title "Preperations". Many grammar and spelling errors throughout ("walk able", "Mosi", "logde", "Massai", "Leaky").
- **Encoding**: on 17 pages every closing double quote (”) is stored as invalid UTF-8 (`E2 80 3F`), so visitors see "�?". The `.html` duplicate of the Lengai page is correct. The Markdown here has the quotes repaired.

## Outdated

- Join-group table: 2 Dec 2026 departure already past; date pages still say 2023.
- Copyright 2023; Mobirise project file last saved Feb 2025; Mobirise v5.6.11.
- Visa info: "travellers cheques", "visa on arrival USD 50 / USA USD 100", no mention of the Tanzania eVisa. Yellow-fever wording is generic.
- Park fee / VAT wording should be checked against current KINAPA/TANAPA rates (prices may predate the 2024-2025 park fee increases).
- Mount Meru page: no altitudes on the 3-day page, "big Meru peak".

## Missing information needed for the new site

- **Booking flow**: today every product page has an enquiry form (Mobirise form service, POST to `https://mobirise.eu/`, fields: product name, name, email, phone, message). No dates, group size, room type or add-ons are asked. There is no availability, no online booking, no confirmation email content and no privacy notice/consent on the forms. Join-group "Join now" pages are the same enquiry form.
- **Payment**: Terms say: agree itinerary → Maua sends bank details (USD account at Exim Bank Tanzania) → 10% deposit within 2 weeks → balance **on arrival** (cash? card?). Need: whether cards/online payments (Stripe, Pesapal, PayPal, Flutterwave) are wanted, currency, surcharges, how the balance is paid on arrival, invoice/receipt process.
- Cancellation policy exists (75% / 50% / 25% / 0% refund); need the policy for park fees already paid, rescheduling, Maua cancelling, force majeure, and travel-insurance requirements (Kilimanjaro rescue cover up to 6,000 m).
- Prices: day trips, Zanzibar packages, Ngorongoro trekking, join-group, Meru/Lengai single supplements, extra hotel nights, private vs group, season (high/low), valid year, child prices, park-fee changes.
- Licences: TALA tour operator licence number, KATO/TATO/KIATO membership, KPAP/IMEC porter partnership, liability insurance. None are shown.
- Opening hours, office address details (street, postal box), WhatsApp vs phone hours, response time.
- Gear rental: price list (the site mentions rental in three places with three different stories).
- Safety: oxygen/oximeter is claimed; need evacuation/rescue procedure, first-aid training of guides (WFR?), crew size per climber, summit success statistics that Maua can stand behind.
- Group sizes for safaris (vehicle max 7, average 5) vs price tiers up to 10 people.
- Real reviews/testimonials (count and rating) to replace "Reviews 5 Stars".
- Photos with alt text and captions; who owns the rights (several Unsplash images, partner photos).
- Privacy policy / cookie notice (GA4 and Tawk.to run without consent; no privacy page exists).
- Translations: the new site plans 20 languages; source content is English only.

## Tech / SEO state

- **Platform**: Mobirise 5.6.11 static export served as `.php` on LiteSpeed shared hosting (PHP 8.2). No CMS, no sitemap, no robots.txt.
- **HTTPS**: `https://mauaadventures.com` OK. `https://www.mauaadventures.com` has a certificate for `*.web-hosting.com` (name mismatch, browsers show an error). `http://` redirects to https.
- **Exposure**: `project.mobirise` (full site source, incl. old pages) and `/assets/` directory listings are public.
- **Titles**: pattern "Page | Maua Adventures"; join date pages use raw strings like "Date : 9 december 2026 Route : lemosho Number of days : 8".
- **Meta descriptions**: present on most pages but often the first sentence of body text, wrong (About us = Zanzibar text) or duplicated (safari pages); empty on `mount-kilimanjaro.php`, `day-trips.php`, `wildlife-safari-routes.php`.
- **Headings**: 17 of 56 pages have no H1, 27 have two H1s; home H1 is "Our wildlife safari package category".
- **Social/OG**: `og:image` and `twitter:image:src` are empty on every page; no `og:title`/`og:description`/`og:url`; no canonical tags; `<html>` has no `lang` attribute.
- **Structured data**: one `Organization` JSON-LD on the home page only, with a 404 logo URL and a different Instagram handle. No `TouristTrip`, `Product/Offer`, `FAQPage`, `LocalBusiness/TravelAgency`, `BreadcrumbList` or review markup.
- **Images**: 87 used images, 48 MB in total; 46 are 3,000-6,000 px wide JPEGs (40 MB), e.g. `dsc-284.jpg` 6000×4000 at 6.6 MB used as a CSS background. Home page loads ~10 MB of images, About ~11 MB. No `srcset`, no WebP/AVIF, no lazy loading attributes. Only 4 images have alt text (team names); every other `alt` is empty.
- **CSS/JS**: 18 stylesheets and 13 scripts on the home page; `mbr-additional.css` is 1.5 MB uncompressed (63 KB brotli) because it holds styles for every page; `smart-cart/minicart-theme.css` is 404. Long cache headers (1 year) and brotli are enabled, which helps repeat visits.
- **Tracking**: GA4 `G-4YF6P4JWY1` on every page except `8-days-lemosho-route.php`; Tawk.to and the WhatsApp widget on every page except that one and `wildlife-safari-routes.html`. Google site verification `tju_opmgL8zmGEs30tXnX-sT01rGLht2-Be2wzEuTTQ`. No cookie consent.
- **Forms**: Mobirise form service with reCAPTCHA token; submissions go to an address hidden in an encrypted token (should be confirmed with Maua, probably info@mauaadventures.com).
- **URLs** to redirect from the new site: all `*.php` URLs listed above plus `/index.php`, the extensionless variants the server already answers (e.g. `/contact-us`), the two `.html` duplicates, `8-days-lemosho-route.php`, the three orphan hotel pages, and the join-date pages.

## Files written

- `content/pages/*.md`: 59 files (56 pages, 2 `--html-variant` duplicates, `_site-chrome.md`).
- `content/data/company.json`, `kilimanjaro-routes.json`, `treks.json`, `safaris.json`, `day-trips.json` (also Zanzibar), `faq.json`, `packing-list.json`, `preparation.json`, `assets.json`.
- `public/media/original/`: 87 images (all images referenced by live pages and CSS, incl. logo/favicon `new-logo-1.png`). The 89 unreferenced files in the server's image folder are listed in `assets.json` but not downloaded.
- Waypoint coordinates in `kilimanjaro-routes.json` and `treks.json` come from OpenStreetMap (Overpass query on 2026-12-08); Buffalo Camp and Little Lent Hill are estimates (marked). Altitudes as printed by Maua are kept separately in `alt_m_maua`.
