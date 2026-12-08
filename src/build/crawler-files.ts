import { baseLocale, locales, localizeHref } from "#/paraglide/runtime.js";

/**
 * Pages that have a canonical address and hreflang like every other but stay out of the sitemap,
 * as on Hashiwokakero: the legal texts are not what anyone searches for.
 */
export const unlistedPages: readonly string[] = ["/impressum", "/datenschutz"];

/**
 * The robots.txt of the site. Everything may be crawled: the pages that must not be indexed
 * (`/lab/…`, `/designs/…`) say so with a `noindex` header, which crawlers only see when they are
 * allowed to fetch the page.
 */
export function robotsTxt(origin: string): string {
  return ["User-agent: *", "Allow: /", "", `Sitemap: ${origin}/sitemap.xml`, ""].join("\n");
}

function escapeXml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function alternates(origin: string, page: string): string[] {
  const link = (hreflang: string, href: string) =>
    `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(`${origin}${href}`)}"/>`;
  return [
    ...locales.map((locale) => link(locale, localizeHref(page, { locale }))),
    link("x-default", localizeHref(page, { locale: baseLocale })),
  ];
}

/**
 * The sitemap: every listed page in every language, each with the addresses of all its
 * languages and `x-default`, and the day the site's content last changed.
 */
export function sitemapXml(origin: string, pages: readonly string[], lastmod: string): string {
  const entries = pages
    .filter((page) => !unlistedPages.includes(page))
    .flatMap((page) => {
      const links = alternates(origin, page);
      return locales.map((locale) =>
        [
          "  <url>",
          `    <loc>${escapeXml(`${origin}${localizeHref(page, { locale })}`)}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          ...links,
          "  </url>",
        ].join("\n"),
      );
    });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}
