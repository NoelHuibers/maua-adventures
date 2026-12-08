import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { expect, test as it } from "@playwright/test";
import sharp from "sharp";
import { expectNoA11yViolations } from "./helpers.ts";

/** The prerendered pages the build wrote; the server answers these without rendering. */
const publicDir = join(import.meta.dirname, "../.output/public");
const localeCount = 20;
const listedPerLocale = 45;

const entities: Readonly<Record<string, string>> = {
  "&amp;": "&",
  "&quot;": '"',
  "&#x27;": "'",
  "&#39;": "'",
  "&lt;": "<",
  "&gt;": ">",
};
const entity = /&(?:amp|quot|lt|gt|#x27|#39);/gu;
const decode = (text: string) => text.replace(entity, (match) => entities[match] ?? match);

const titleTag = /<title>(?<v>[^<]*)<\/title>/gu;
const canonicalLink = /<link rel="canonical" href="(?<v>[^"]*)"/gu;
const alternateLink = /<link rel="alternate" hrefLang="(?<v>[^"]+)"/gu;
const localePrefix = /^\/(?<v>zh-Hant|[a-z]{2})(?:\/|$)/gu;
const jsonLd = /<script type="application\/ld\+json">(?<v>[^<]*)<\/script>/gu;
const sitemapLoc = /<loc>(?<v>[^<]+)<\/loc>/gu;
const hiddenPage = /\/(?:designs|lab|impressum|datenschutz)/u;
const sitemapAlternate = /<xhtml:link /gu;
const sitemapLastmod = /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/gu;
const htmlSuffix = /\.html$/u;
const designPage =
  /^(?<locale>\/(?:zh-Hant|[a-z]{2}))?\/(?:kanga|survey|summit-night)(?<rest>\/.*)?$/u;
const htmlStart = /^<!DOCTYPE html><html data-design="[abc]" /u;

/** Every match of the group named `v`, with HTML entities decoded. */
function captures(pattern: RegExp, text: string): string[] {
  return [...text.matchAll(pattern)].map((match) => decode(match.groups?.["v"] ?? ""));
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      return htmlFiles(path);
    }
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

/** `de/kilimanjaro.html` is served at `/de/kilimanjaro`, `index.html` at `/`. */
function urlPath(file: string): string {
  const path = `/${relative(publicDir, file).replace(htmlSuffix, "")}`;
  return path === "/index" ? "/" : path;
}

type Head = {
  path: string;
  html: string;
  title: string;
  description: string;
  canonical: string;
  alternates: string[];
  meta: (key: string) => string;
};

function readHead(file: string): Head {
  const html = readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>"));
  const meta = (key: string) =>
    captures(new RegExp(`<meta (?:name|property)="${key}" content="(?<v>[^"]*)"`, "gu"), head)[0] ??
    "";
  return {
    path: urlPath(file),
    html,
    title: captures(titleTag, head)[0] ?? "",
    description: meta("description"),
    canonical: captures(canonicalLink, head)[0] ?? "",
    alternates: captures(alternateLink, head),
    meta,
  };
}

const prerendered = htmlFiles(publicDir)
  .filter((file) => !relative(publicDir, file).startsWith("designs"))
  .map(readHead);
/** The pages of the design sites (`/kanga/…`, `/de/survey/…`), previews of the listed pages. */
const designPages = prerendered.filter((page) => designPage.test(page.path));
const pages = prerendered.filter((page) => !designPage.test(page.path));
const { origin } = new URL(pages.find((page) => page.path === "/")?.canonical ?? "");

function headProblems(page: Head): string[] {
  const { path, title, description, canonical, alternates, meta } = page;
  const checks: [boolean, string][] = [
    [title.length > 0 && title.length <= 60, `title has ${title.length} characters`],
    [
      description.length >= 50 && description.length <= 155,
      `description has ${description.length} characters`,
    ],
    [canonical === `${origin}${path}`, `canonical is ${canonical}`],
    [alternates.length === localeCount + 1, `${alternates.length} hreflang links`],
    [alternates.at(-1) === "x-default", "no x-default"],
    [meta("og:title").length > 0 && meta("og:url") === canonical, "Open Graph title or url"],
    [meta("og:image").startsWith(`${origin}/og/`), "no Open Graph image"],
    [meta("twitter:card") === "summary_large_image", "no Twitter card"],
    [page.html.includes('<script type="application/ld+json">'), "no JSON-LD"],
    [!page.html.includes('name="robots"'), "robots meta on a listed page"],
  ];
  return checks.filter(([ok]) => !ok).map(([, problem]) => `${path}: ${problem}`);
}

function duplicates(values: readonly string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) !== index);
}

it("every prerendered page has its own title, description, canonical and alternates", () => {
  expect(pages).toHaveLength(localeCount * (listedPerLocale + 2));
  expect(pages.flatMap(headProblems)).toEqual([]);
  expect(duplicates(pages.map((page) => page.title))).toEqual([]);
  expect(duplicates(pages.map((page) => page.description))).toEqual([]);
});

it("every prerendered page names its language and direction", () => {
  const wrong = pages.filter(({ path, html }) => {
    const lang = captures(localePrefix, path)[0] ?? "en";
    const dir = lang === "ar" ? "rtl" : "ltr";
    return !(htmlStart.test(html) && html.includes(` dir="${dir}" lang="${lang}">`));
  });
  expect(wrong.map((page) => page.path)).toEqual([]);
});

it("every design site page is noindex and points its canonical at the unprefixed page", () => {
  expect(designPages.length).toBeGreaterThan(0);
  const wrong = designPages.filter(({ path, html, canonical }) => {
    const { locale = "", rest = "" } = designPage.exec(path)?.groups ?? {};
    const unprefixed = `${locale}${rest}` || "/";
    return !(
      html.includes('<meta name="robots" content="noindex"/>') &&
      canonical === `${origin}${unprefixed}`
    );
  });
  expect(wrong.map((page) => page.path)).toEqual([]);
});

it("every JSON-LD block parses and names a schema.org type", () => {
  const blocks = pages.flatMap(({ path, html }) =>
    captures(jsonLd, html).map((json) => ({ path, json })),
  );
  const broken = blocks.filter(({ json }) => {
    const value: unknown = JSON.parse(json);
    return !(typeof value === "object" && value !== null && "@context" in value);
  });
  expect(blocks.length).toBeGreaterThanOrEqual(pages.length);
  expect(broken.map(({ path }) => path)).toEqual([]);
});

it("robots.txt allows everything and points to the sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.headers()["content-type"]).toContain("text/plain");
  const text = await response.text();
  expect(text).toContain("Allow: /");
  expect(text).not.toContain("Disallow");
  expect(text).toContain(`Sitemap: ${origin}/sitemap.xml`);
});

it("the sitemap lists every listed page in every language with its alternates", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.headers()["content-type"]).toContain("xml");
  const xml = await response.text();
  const urls = captures(sitemapLoc, xml);
  expect(urls).toHaveLength(localeCount * listedPerLocale);
  expect(duplicates(urls)).toEqual([]);
  expect(urls.filter((url) => hiddenPage.test(url))).toEqual([]);
  expect(xml.match(sitemapAlternate)).toHaveLength(urls.length * (localeCount + 1));
  expect(xml.match(sitemapLastmod)).toHaveLength(urls.length);
});

it("every Open Graph image is a small 1200 by 630 JPEG", async () => {
  const images = [...new Set(pages.map((page) => page.meta("og:image")))];
  const sizes = await Promise.all(
    images.map(async (url) => {
      const file = join(publicDir, new URL(url).pathname);
      const { width, height, format } = await sharp(file).metadata();
      const small = statSync(file).size < 125_000;
      return { url, ok: width === 1200 && height === 630 && format === "jpeg" && small };
    }),
  );
  expect(sizes.filter(({ ok }) => !ok).map(({ url }) => url)).toEqual([]);
});

it("the design boards stay out of search", () => {
  const boards = htmlFiles(join(publicDir, "designs")).map((file) => readFileSync(file, "utf8"));
  expect(boards.length).toBeGreaterThan(0);
  expect(boards.filter((html) => !html.includes('<meta name="robots" content="noindex">'))).toEqual(
    [],
  );
});

it("a hydrated page keeps one title and one canonical", async ({ page }) => {
  await page.goto("/de/kilimanjaro/lemosho-8-days");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page).toHaveTitle(/Lemosho/u);
  await expectNoA11yViolations(page);
});
