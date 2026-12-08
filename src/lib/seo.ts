import { loadSeo } from "#/content/load.ts";
import type { PageMeta, SeoText } from "#/content/text.ts";
import { designOf } from "#/lib/design-prefixes.ts";
import { ogLocales } from "#/lib/locales.ts";
import { ogImagePath, ogImageSize, pageUrl } from "#/lib/page-urls.ts";
import { company, siteOrigin } from "#/lib/site.ts";
import { breadcrumbList, type JsonLd, type Linked, siteGraph } from "#/lib/structured-data.ts";
import { m } from "#/paraglide/messages.js";
import { baseLocale, getLocale, type Locale, locales } from "#/paraglide/runtime.js";

/** Search results cut titles at about 60 characters and descriptions at about 155. */
export const titleLimit = 60;
export const descriptionLimit = 155;

const siteSuffix = ` · ${company.name}`;

/**
 * The title in the tab and in search results: the page's title, followed by the site name when
 * the page's title does not name the site already and both still fit in 60 characters.
 */
export function documentTitle(title: string): string {
  if (title.includes(company.name) || title.length + siteSuffix.length > titleLimit) {
    return title;
  }
  return `${title}${siteSuffix}`;
}

/** The title and description of the page at `path`; every page of the site has both. */
export function pageMeta(text: SeoText, path: string): PageMeta {
  const meta = text[path];
  if (meta === undefined) {
    throw new Error(`No title and description for ${path} in seo.json`);
  }
  return meta;
}

/** The overview pages a page can sit under, by the label its breadcrumbs show. */
const sectionLabels: Readonly<Record<string, () => string>> = {
  "/": m.nav_home,
  "/kilimanjaro": m.nav_kilimanjaro,
  "/kilimanjaro/preparation": m.preparation_title,
  "/treks": m.nav_treks,
  "/safaris": m.nav_safaris,
  "/day-trips": m.nav_day_trips,
};

/**
 * The breadcrumb trail of a page two or more levels deep, which shows breadcrumbs: home, the
 * sections above it, then the page itself. Top-level pages have none.
 */
export function breadcrumbTrail(path: string, name: string): Linked[] {
  const segments = path.split("/").filter((segment) => segment !== "");
  if (segments.length < 2) {
    return [];
  }
  const parents = segments
    .slice(0, -1)
    .map((_, index) => `/${segments.slice(0, index + 1).join("/")}`);
  return [
    ...["/", ...parents].flatMap((parent) => {
      const label = sectionLabels[parent];
      return label === undefined ? [] : [{ name: label(), path: parent }];
    }),
    { name, path },
  ];
}

/**
 * What a route can change about the head: `noindex` for a page search engines should leave out
 * (a design preview), and the base-locale path its canonical and hreflang point to instead of
 * its own.
 */
export type SeoOverrides = {
  readonly robots?: "noindex";
  readonly canonicalPath?: string;
};

/** What a page says about itself to search engines and link previews. */
export type SeoPage = {
  /** The page's path in the base locale, such as `/` or `/kilimanjaro/faq`. */
  readonly path: string;
  readonly meta: PageMeta;
  /** JSON-LD nodes, written as one `@graph`. */
  readonly structuredData?: readonly JsonLd[];
  readonly overrides?: SeoOverrides;
};

/**
 * The overrides for a page at `pathname` as the browser sees it: a design-prefixed page
 * (`/kanga/…`, `/de/survey/…`) is `noindex`; its canonical and hreflang already point at the
 * unprefixed page, because heads are built from the unprefixed path.
 */
export function seoOverridesFor(pathname: string): SeoOverrides {
  return designOf(pathname) === undefined ? {} : { robots: "noindex" };
}

function socialMeta(page: SeoPage, locale: Locale) {
  const image = `${siteOrigin}${ogImagePath(page.path)}`;
  const { title, description } = page.meta;
  return [
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: company.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: pageUrl(page.path, locale) },
    { property: "og:locale", content: ogLocales[locale] },
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: String(ogImageSize.width) },
    { property: "og:image:height", content: String(ogImageSize.height) },
    { property: "og:image:alt", content: title },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: title },
  ];
}

/** JSON for a script element: `<` is escaped, so no text can close the element. */
export function scriptJson(value: unknown): string {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

/**
 * The head of an indexable page in a language: title, description, the canonical address, the
 * page in every language plus `x-default` (English), Open Graph and X cards, and the structured
 * data as one JSON-LD graph. The canonical address never carries a query, so `?book=1` or
 * `?design=b` never become pages of their own.
 */
export function seoHead(page: SeoPage, locale: Locale) {
  const target = page.overrides?.canonicalPath ?? page.path;
  const robots =
    page.overrides?.robots === undefined
      ? []
      : [{ name: "robots", content: page.overrides.robots }];
  const scripts =
    page.structuredData === undefined || page.structuredData.length === 0
      ? []
      : [
          {
            type: "application/ld+json",
            children: scriptJson({
              "@context": "https://schema.org",
              "@graph": page.structuredData,
            }),
          },
        ];
  return {
    meta: [
      { title: documentTitle(page.meta.title) },
      { name: "description", content: page.meta.description },
      ...robots,
      ...socialMeta({ ...page, path: target }, locale),
    ],
    scripts,
    links: [
      { rel: "canonical", href: pageUrl(target, locale) },
      ...locales.map((other) => ({
        rel: "alternate",
        hrefLang: other,
        href: pageUrl(target, other),
      })),
      { rel: "alternate", hrefLang: "x-default", href: pageUrl(target, baseLocale) },
    ],
  };
}

/** Structured data of one page, built from its title and description in the page's language. */
export type PageGraph = (meta: PageMeta, locale: Locale) => readonly JsonLd[];

/**
 * The head of the page at `path` in the current language, with its title and description from
 * `seo.json` (each language's file is its own small chunk, so a page loads only its own words).
 * The graph always holds the website, the company and, on deeper pages, the breadcrumbs; `graph`
 * adds what is particular to the page.
 */
export async function pageSeo(path: string, graph?: PageGraph, overrides?: SeoOverrides) {
  const locale = getLocale();
  const meta = pageMeta(await loadSeo(locale), path);
  const trail = breadcrumbTrail(path, meta.title);
  const structuredData = [
    ...siteGraph(locale),
    ...(trail.length === 0 ? [] : [breadcrumbList(trail, locale)]),
    ...(graph === undefined ? [] : graph(meta, locale)),
  ];
  return seoHead(
    overrides === undefined
      ? { path, meta, structuredData }
      : { path, meta, structuredData, overrides },
    locale,
  );
}

/** The head of a page that search engines should not index, such as a lab page. */
export function noindexHead(title: string, description?: string) {
  return {
    meta: [
      { title: documentTitle(title) },
      ...(description === undefined ? [] : [{ name: "description", content: description }]),
      { name: "robots", content: "noindex" },
    ],
  };
}
