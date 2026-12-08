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
script, in every locale, including Arabic, Thai, CJK and Hindi:

- Maua Adventures, Moshi, Arusha, Zanzibar, Tanzania only where the language has no common
  exonym (most do: Tansania, Tanzanie, Танзания, تنزانيا, タンザニア, 坦桑尼亚 …; use those)
- Kilimanjaro and Mount Meru: use the language's usual name where one exists (Kilimandscharo,
  Килиманджаро, كليمنجارو, キリマンジャロ, 乞力马扎罗山, 吉力馬札羅山, 킬리만자로); otherwise keep it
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
| it | Lei, or impersonal |
| es | usted |
| pt | você (Brazilian Portuguese, `pt_BR`) |
| nl | u |
| pl | impersonal or plural forms; avoid "Ty" |
| tr | siz |
| ru | вы (lower case) |
| uk | ви (lower case) |
| ar | Modern Standard Arabic, polite plural forms |
| hi | आप |
| id | Anda |
| vi | bạn; quý khách in booking and legal context |
| th | polite, without gendered particles (ครับ/ค่ะ) in UI labels |
| ja | です・ます |
| ko | 합니다체 for sentences, nouns for labels |
| zh, zh-Hant | 您 |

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
