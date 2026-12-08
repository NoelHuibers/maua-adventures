# SEO

How the site presents itself to search engines, and what only the owner can do. The patterns
behind it are in `docs/conventions.md` under "SEO patterns" and "Language switch".

## What the build produces

- Every page in every language has its own title, description, canonical, hreflang links for
  all 20 languages plus `x-default`, Open Graph and Twitter tags, and one JSON-LD graph.
  Titles and descriptions are in `src/content/locales/<locale>/seo.json`.
- `/robots.txt` allows everything and names the sitemap.
- `/sitemap.xml` lists 45 pages in 20 languages (900 URLs) with alternates and `lastmod`.
  Impressum and Datenschutz are left out but stay indexable.
- `/og/<path>.jpg`: one 1200×630 social image per page.
- `/designs/*`, `/lab/*` and the design previews (`/kanga/…`, `/survey/…`, `/summit-night/…`)
  are noindex. Their canonical points to the plain page and robots.txt does not block them.

## Moving to mauaadventures.com (#14)

1. Point the domain at Vercel and add both `mauaadventures.com` and `www.mauaadventures.com`
   to the project, with `www` redirecting to the bare domain (or the other way round; pick one
   and keep it).
2. Change `siteOrigin` in `src/lib/site.ts` to `https://mauaadventures.com` and merge. That one
   constant feeds canonicals, hreflang, Open Graph, JSON-LD, robots.txt and the sitemap.
3. Check that the old URLs still land on their new pages: every URL in
   `content/SCRAPE-NOTES.md` answers 301 on the Vercel URL today (checked 2026-12-08, all 57
   plus the versions without `.php` and the broken `contact us.php`), so they will on the
   domain too once it points at Vercel.

What the old host does today, for the DNS switch:

| Request | Answer |
| --- | --- |
| `http://mauaadventures.com/` | 301 to `https://mauaadventures.com/` |
| `https://mauaadventures.com/` | 200 (old site) |
| `http://www.mauaadventures.com/` | 301 to `https://www.mauaadventures.com/` |
| `https://www.mauaadventures.com/` | certificate does not cover `www`; browsers show an error |

After the switch Vercel issues certificates for both names, which fixes the `www` error.

## Owner checklist

- [ ] Google Search Console: add a **Domain property** for `mauaadventures.com` (DNS TXT
      record), so `http`, `https`, `www` and the bare domain count as one site.
- [ ] Submit `https://mauaadventures.com/sitemap.xml` under Sitemaps.
- [ ] Use URL inspection to request indexing for `/`, `/de`, `/fr` and `/kilimanjaro`.
- [ ] Bing Webmaster Tools: "Import from Google Search Console".
- [ ] After a few weeks, open "Pages" in Search Console and look at what is "Crawled,
      currently not indexed" or "Duplicate, Google chose different canonical".
- [ ] Run `pnpm lighthouse https://mauaadventures.com` after the switch and commit the report.

## Lighthouse

`pnpm lighthouse [base-url]` runs Lighthouse on `/`, `/de`, `/ar`, `/kilimanjaro`,
`/kilimanjaro/lemosho-8-days`, `/kilimanjaro/faq`, `/safaris` and `/impressum`, on mobile and
desktop, and writes `docs/lighthouse/<date>-<host>.md` with the scores and every audit that
did not pass. Without an argument it uses `http://127.0.0.1:3000` (`pnpm build && pnpm start`).
Set `CHROME_PATH` if Chrome is not found.
