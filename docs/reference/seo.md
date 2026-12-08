<!-- Sources:
     /home/huibers/repos/ai-simulation-harness/apps/web/src/site/page-head.ts (TanStack Start head(): canonical, hreflang, OG)
     /home/huibers/repos/ai-simulation-harness/apps/web/src/site/crawler-files.ts (robots.txt, sitemap.xml with alternates)
     /home/huibers/repos/Hashiwokakero/src/seo.rs (PageMeta and sitemap for 20 locales, Rust)
     Verbatim. The process notes are in /home/huibers/repos/Hashiwokakero/docs/seo.md. -->

# SEO reference

## Head tags per page (Entwirren, TanStack Start + Paraglide, `src/site/page-head.ts`)

```ts
import { m } from "../generated/paraglide/messages.js";
import type { Locale } from "../generated/paraglide/runtime.js";
import { getLocale, locales, localizeHref } from "../generated/paraglide/runtime.js";
import { noticesPage, site } from "./site-config.ts";

const openGraphLocales: Readonly<Record<Locale, string>> = { de: "de_DE", en: "en_GB" };

/** The Open Graph image in assets/og-image.png, the same for both languages: its text is the English tagline. */
const ogImage = { path: "/og-image.png", width: "1200", height: "630" } as const;

/** What a public page says about itself in the head. */
interface PublicPage {
  /** The page's path in the base locale, such as `/` or `/impressum`. */
  readonly path: string;
  readonly title: string;
  readonly description: string;
  /** JSON-LD objects, rendered as one graph. */
  readonly structuredData?: readonly Readonly<Record<string, unknown>>[];
}

/** JSON for a script element: `<` is escaped so no text can close the element. */
function scriptJson(value: unknown): string {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

/**
 * The head of a public page in the current language: title, description,
 * canonical address, the page in each language and as `x-default`, Open
 * Graph and Twitter card tags, structured data, and `rel="license"`
 * pointing to the third-party notices of the code the page ships, which no
 * visible link names. Every absolute address starts with `origin`, by
 * default the configured site address.
 */
function publicPageHead(page: PublicPage, origin: string = site.origin) {
  const locale = getLocale();
  const absolute = (path: string) => `${origin}${path}`;
  const url = absolute(localizeHref(page.path, { locale }));
  const imageAlt = m.og_image_alt({ product: site.productName, tagline: site.tagline });
  const scripts: { readonly type: string; readonly children: string }[] = [];
  if (page.structuredData !== undefined) {
    scripts.push({
      type: "application/ld+json",
      children: scriptJson({ "@context": "https://schema.org", "@graph": page.structuredData }),
    });
  }
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.productName },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: url },
      { property: "og:locale", content: openGraphLocales[locale] },
      ...locales
        .filter((other) => other !== locale)
        .map((other) => ({ property: "og:locale:alternate", content: openGraphLocales[other] })),
      { property: "og:image", content: absolute(ogImage.path) },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: ogImage.width },
      { property: "og:image:height", content: ogImage.height },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [
      { rel: "canonical", href: url },
      ...locales.map((other) => ({
        rel: "alternate",
        hrefLang: other,
        href: absolute(localizeHref(page.path, { locale: other })),
      })),
      {
        rel: "alternate",
        hrefLang: "x-default",
        href: absolute(localizeHref(page.path, { locale: "de" })),
      },
      { rel: "license", href: localizeHref(noticesPage.path, { locale }) },
    ],
    scripts,
  };
}

export type { PublicPage };
export { publicPageHead };
```

## robots.txt and sitemap.xml (Entwirren, `src/site/crawler-files.ts`)

Served from `src/server.ts` before the app handler. Entwirren has two locales; for Maua build
`localePrefixes` from Paraglide's `locales` (English has no prefix).

```ts
import { indexedPages } from "./public-paths.ts";
import { securityText, securityTxtPath } from "./security-txt.ts";
import { site } from "./site-config.ts";
import { webManifest } from "./web-manifest.ts";

/** The locales of the public pages and the path prefix of each. German has none. */
const localePrefixes = { de: "", en: "/en" } as const;

/** The app's own pages, which crawlers have no business in. */
const appPages = ["/app", "/settings", "/sign-in", "/dev"] as const;

/** Paths that answer machines, not readers. */
const machinePaths = ["/api/", "/_serverFn/"] as const;

/**
 * The robots.txt of the site: the public pages may be crawled, the app, the
 * settings, the sign-in page and the API may not. App pages also send
 * noindex themselves.
 */
function robotsText(origin: string): string {
  const disallowed = [
    ...Object.values(localePrefixes).flatMap((prefix) =>
      appPages.map((page) => `${prefix}${page}`),
    ),
    ...machinePaths,
  ];
  return [
    "User-agent: *",
    "Allow: /",
    ...disallowed.map((path) => `Disallow: ${path}`),
    "",
    `Sitemap: ${origin}/sitemap.xml`,
    "",
  ].join("\n");
}

function alternates(origin: string, path: string): string[] {
  return [
    ...Object.entries(localePrefixes).map(
      ([locale, prefix]) =>
        `    <xhtml:link rel="alternate" hreflang="${locale}" href="${origin}${prefix}${path}"/>`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${path}"/>`,
  ];
}

/** The sitemap of the public pages in both languages, each with its alternates. */
function sitemapXml(origin: string): string {
  const entries = indexedPages.flatMap((path) =>
    Object.values(localePrefixes).map((prefix) =>
      [
        "  <url>",
        `    <loc>${origin}${prefix}${path}</loc>`,
        ...alternates(origin, path),
        "  </url>",
      ].join("\n"),
    ),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

const hour = "public, max-age=3600";
const day = "public, max-age=86400";

/**
 * The files the server writes at the site root, with content type, cache
 * lifetime and body. Each is built from the site configuration and the
 * origin of the request, so none of them can drift from the pages.
 */
const crawlerFiles: Readonly<
  Record<
    string,
    { readonly type: string; readonly cache: string; readonly body: (origin: string) => string }
  >
> = {
  "/robots.txt": { type: "text/plain; charset=utf-8", cache: hour, body: robotsText },
  "/sitemap.xml": { type: "application/xml; charset=utf-8", cache: hour, body: sitemapXml },
  "/manifest.webmanifest": {
    type: "application/manifest+json; charset=utf-8",
    cache: day,
    body: webManifest,
  },
  [securityTxtPath]: { type: "text/plain; charset=utf-8", cache: day, body: securityText },
};

/** Answers a GET for one of the server's root files. Any other request gets undefined. */
function crawlerResponse(request: Request): Response | undefined {
  const file = crawlerFiles[new URL(request.url).pathname];
  if (request.method !== "GET" || file === undefined) {
    return undefined;
  }
  return new Response(file.body(site.origin), {
    headers: { "Content-Type": file.type, "Cache-Control": file.cache },
  });
}

export { crawlerResponse, robotsText, sitemapXml };
```

## The same for 20 locales (Hashi, `src/seo.rs`, excerpt)

```rust
#[component]
pub fn PageMeta(
    /// Shown in the tab and as the search result title, keep it under 60 characters.
    #[prop(into)]
    title: Signal<String>,
    /// The search result snippet, keep it under 160 characters.
    #[prop(into)]
    description: Signal<String>,
    /// Path of the page, e.g. `/rules`.
    path: &'static str,
    /// JSON-LD structured data, see [`site_ld`] and [`faq_ld`].
    #[prop(optional)]
    json_ld: Option<String>,
) -> impl IntoView {
    let i18n = use_i18n();
    // The language is fixed per request on the server, where crawlers read these tags
    let locale = i18n.get_locale_untracked();
    let url = format!("{SITE_URL}{}", localized(locale, path));
    let alternates = Locale::get_all()
        .iter()
        .map(|l| {
            view! {
                <Link
                    rel="alternate"
                    hreflang=l.as_str()
                    href=format!("{SITE_URL}{}", localized(*l, path))
                />
            }
        })
        .collect_view();
    let og_alternates = Locale::get_all()
        .iter()
        .filter(|l| **l != locale)
        .map(|l| view! { <Meta property="og:locale:alternate" content=og_locale(*l) /> })
        .collect_view();
    let (image, image_alt) = page_image(locale, path);
    view! {
        <Title text=title_text(move || title.get()) />
        <Meta name="description" content=move || description.get() />
        <Link rel="canonical" href=url.clone() />
        {alternates}
        <Link rel="alternate" hreflang="x-default" href=format!("{SITE_URL}{path}") />
        <Meta property="og:type" content="website" />
        <Meta property="og:site_name" content=SITE_NAME />
        <Meta property="og:locale" content=og_locale(locale) />
        {og_alternates}
        <Meta property="og:title" content=move || title.get() />
        <Meta property="og:description" content=move || description.get() />
        <Meta property="og:url" content=url />
        <Meta property="og:image" content=image.clone() />
        <Meta property="og:image:type" content="image/png" />
        <Meta property="og:image:width" content="1200" />
        <Meta property="og:image:height" content="630" />
        <Meta property="og:image:alt" content=image_alt.clone() />
        <Meta name="twitter:card" content="summary_large_image" />
        <Meta name="twitter:title" content=move || title.get() />
        <Meta name="twitter:description" content=move || description.get() />
        <Meta name="twitter:image" content=image />
        <Meta name="twitter:image:alt" content=image_alt />
        {json_ld.map(|json| view! { <Script type_="application/ld+json">{json}</Script> })}
    }
// …
const SITEMAP: [(&str, &str, &str); 10] = [
    ("/", "daily", "1.0"),
    ("/play", "monthly", "0.8"),
    ("/ranks", "daily", "0.7"),
    ("/rules", "monthly", "0.8"),
    ("/create", "monthly", "0.6"),
    ("/lab", "monthly", "0.5"),
    ("/lab/leaderboard", "daily", "0.7"),
    ("/lab/submit", "monthly", "0.5"),
    ("/lab/benchmarks", "monthly", "0.4"),
    ("/lab/seasons", "monthly", "0.4"),
];

/// The pages that change with every day's daily, at midnight UTC: the daily itself (its board,
/// its preview image, the week) and its ranking. Their `<lastmod>` is today. The others have
/// none: their content changes with deploys, and only some deploys change it, and Google trusts
/// a sitemap's `lastmod` only while it is right.
const NEW_EVERY_DAY: [&str; 2] = ["/", "/ranks"];

/// `sitemap.xml` with every page in every language, each listing its translations.
pub fn sitemap() -> String {
    sitemap_on(today())
}

/// The sitemap on `day`.
fn sitemap_on(day: i64) -> String {
    let today = crate::model::date_string(day);
    let mut xml = String::from(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n\
         <urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\">\n",
    );
    for (path, freq, priority) in SITEMAP {
        let alternates: String = Locale::get_all()
            .iter()
            .map(|l| {
                format!(
                    "    <xhtml:link rel=\"alternate\" hreflang=\"{}\" href=\"{SITE_URL}{}\"/>\n",
                    l.as_str(),
                    localized(*l, path)
                )
            })
            .chain(std::iter::once(format!(
                "    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"{SITE_URL}{path}\"/>\n"
            )))
            .collect();
        let lastmod = if NEW_EVERY_DAY.contains(&path) {
            format!("    <lastmod>{today}</lastmod>\n")
        } else {
            String::new()
        };
        for l in Locale::get_all() {
            let _ = write!(
                xml,
                "  <url>\n    <loc>{SITE_URL}{}</loc>\n{alternates}{lastmod}    <changefreq>{freq}</changefreq>\n    <priority>{priority}</priority>\n  </url>\n",
                localized(*l, path)
            );
        }
    }
    xml.push_str("</urlset>\n");
    xml
}
```
