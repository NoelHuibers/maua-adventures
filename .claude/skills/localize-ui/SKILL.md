---
name: localize-ui
description: Localize Maua Adventures UI strings whenever strings are added or changed. English is the source; every message exists in all 20 locales.
---

English is the base locale and the source of every string. Write the English message first in
`messages/en.json`, then the same key in each of the other 19 files in `messages/`, in the
order of `project.inlang/settings.json`: de, fr, it, es, pt, nl, pl, tr, ru, uk, ar, hi, id,
vi, th, ja, ko, zh, zh-Hant. Never leave a key out or empty; the catalogue test fails, and so
does the build.

## What stays untranslated

Brand, place and route names are proper nouns. Keep them exactly as in English, in Latin
script, in every locale, including Arabic, Thai, CJK and Hindi. The exception is ru and uk:
they write place, route and people names in Cyrillic and decline them, following the table in
`docs/glossary.md` ("Russian and Ukrainian"); the brand, company names, e-mail addresses and
URLs stay Latin there too. Names built in code come from
`src/content/kilimanjaro/place-names.ts`.

- Maua Adventures, Moshi, Arusha, Zanzibar, Kilimanjaro, Mount Meru. Write them as in English
  even where the language has its own name for the place (Kilimandscharo, Kilimandjaro,
  キリマンジャロ); phrase the sentence so the name needs no inflection
- Countries are translated: Tansania, Tanzanie, Танзания, تنزانيا, タンザニア, 坦桑尼亚, 坦尚尼亞
- Route names: Machame, Marangu, Lemosho, Rongai, Shira, Umbwe, Northern Circuit
- Camps and summits: Uhuru Peak, Stella Point, Barranco, Karanga, Barafu, Kibo, Mawenzi
- Parks: Serengeti, Ngorongoro, Tarangire, Lake Manyara, Ol Doinyo Lengai, Materuni, Chemka
- Swahili words used as terms (porter names, "pole pole", "jambo") stay as they are

## Register

Visitors are customers of a tour company. Polite, warm, never stiff.

| Locale | Address |
| --- | --- |
| de | Sie |
| fr | vous |
| it | Lei (lower-case pronouns), or impersonal; short buttons may use the plain imperative (*Prenota*, *Chiudi*) |
| es | usted |
| pt | você forms, Brazilian spelling (`pt_BR`), wording Portugal also accepts (see `docs/glossary.md`) |
| nl | je |
| pl | impersonal forms, *Państwo* where the reader must be named; never *ty* or *wy* in running text; short buttons may use the plain imperative (*Zarezerwuj*, *Wybierz*) |
| tr | siz; suffixes after a Latin name with ’ (*Moshi’den*, *Uhuru Peak’e*) |
| ru | вы (lower case) |
| uk | ви (lower case); Ukrainian wording, not Russian (*мапа*, *трекінг*, *сходження*) |
| ar | Modern Standard Arabic, polite plural forms; buttons and hints use the plural imperative (*احجزوا*) or a verbal noun, never the singular imperative; names in Latin script (Kilimanjaro, Uhuru Peak) |
| hi | आप; plain modern Hindi with the loanwords Hindi speakers use (*रूट*, *पोर्टर*, *गाइड*); names in Latin script with the postposition after them (*Moshi से*) |
| id | Anda (capital A); names in Latin script |
| vi | bạn; quý khách only in the booking form (`booking_*`) and on legal pages; route is *cung đường*, *cung* before a name |
| th | polite, without gendered particles (ครับ/ค่ะ); *คุณ* only where needed; a space around Latin names (*ปีน Kilimanjaro และซาฟารี*) |
| ja | です・ます without honorific chains (no *いたします*, *させていただきます*); no *あなた*; full-width 、。「」（）, no space between Japanese and a Latin name (*Moshi発*, *Lemoshoルート*); names in Latin script |
| ko | 합니다체 for sentences, *-세요* / *-해 주세요* for requests (not *-십시오*), nouns for labels; particles follow the name's pronunciation (*Kilimanjaro를*, *Kibo Hut으로*); names in Latin script |
| zh | 您 throughout, mainland vocabulary; no space next to Latin names or digits (*从Moshi出发*, *{days}天*); route *路线* (*Lemosho路线*), safari *游猎*, porter *背夫*, hut *小屋* |
| zh-Hant | 您 throughout, Taiwan vocabulary written directly, not converted from zh (*網站*, *健行*, *嚮導*, *挑夫*, *山屋*, *高山症*); route *路線*, safari *野生動物之旅*; no space next to Latin names; unit labels keep `Intl`'s space (*{days} 天*, *{altitude} 公尺*) |

## Rules

- Check every placeholder against what it can contain: a number, a route name, a date. Keep
  keys and placeholder names identical across locales; the test compares them.
- Never build a sentence from translated fragments, and never attach grammar to an unknown
  value (Turkish, Polish, Russian, Ukrainian, Hindi and Arabic inflect around it). Rephrase to
  a label form instead: "Route: {route}" rather than "the {route} route".
- Plurals and other real grammatical alternatives use Paraglide variants
  (`{ "match": { "count=1": …, "count=*": … } }` in the message-format plugin), not two keys.
- Sentence case for labels and buttons, no full stop on buttons and labels, full stops on
  sentences. Use each language's own quotes („…" de, « … » fr, «…» ru/uk, 「…」 ja/zh-Hant,
  "…" zh).
- Numbers, prices and dates go through `Intl` (`Intl.NumberFormat`, `Intl.DateTimeFormat`)
  with the page locale, never hard-coded in a message. Prices are in US dollars.
- Arabic is right to left. Do not insert direction marks into messages; the layout uses
  logical properties. Latin names inside Arabic text are fine as they are.
- Chinese: `zh` is Simplified (mainland usage), `zh-Hant` is Traditional (Taiwan usage:
  影片 not 视频, 網站, 資訊). Do not convert one into the other character by character.
- Fixed slots: the header (language button, nav, theme switch) and buttons have little room
  at 360 px. German, Russian, Ukrainian, Vietnamese and Indonesian run longest; check them in
  the browser at 360 px before making a label longer, and prefer an equally natural shorter
  word.
- Legal pages: the Impressum and Datenschutz text itself stays German and English only
  (`src/features/legal/`); only their page chrome is translated.

After editing, run `pnpm lint:fix`, then `pnpm check` (the catalogue test checks keys,
placeholders and empty values) and `pnpm build`. Then look at `/de`, `/ar` and `/ja` at 360 px.
Report honestly: the tests prove the catalogue is complete, not that it is fluent. Name the
locales where you are least sure, so a native speaker can review them.
