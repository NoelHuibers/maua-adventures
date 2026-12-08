import { describe, expect, it } from "vitest";
import type { SeoText } from "#/content/text.ts";
import { locales } from "#/paraglide/runtime.js";
import {
  breadcrumbTrail,
  descriptionLimit,
  documentTitle,
  scriptJson,
  seoHead,
  seoOverridesFor,
  titleLimit,
} from "./seo.ts";
import { siteOrigin } from "./site.ts";
import { sitePages } from "./site-pages.ts";

const seoFiles = import.meta.glob<SeoText>("../content/locales/*/seo.json", {
  eager: true,
  import: "default",
});

function seoText(locale: string): SeoText | undefined {
  return seoFiles[`../content/locales/${locale}/seo.json`];
}

describe("titles and descriptions", () => {
  it.each(locales)("%s: every page has its own, short enough for search results", (locale) => {
    const text = seoText(locale);
    expect(text, `src/content/locales/${locale}/seo.json`).toBeDefined();
    const problems = sitePages.flatMap((page) => {
      const meta = text?.[page];
      if (meta === undefined) {
        return [`${page}: missing`];
      }
      const title = documentTitle(meta.title);
      const { length } = meta.description;
      return [
        ...(title.length > titleLimit ? [`${page}: title has ${title.length} characters`] : []),
        ...(length > descriptionLimit || length < 50
          ? [`${page}: description has ${length} characters`]
          : []),
      ];
    });
    expect(Object.keys(text ?? {}).toSorted()).toEqual([...sitePages].toSorted());
    expect(problems).toEqual([]);
  });

  it.each(locales)("%s: no two pages share a title or a description", (locale) => {
    const text = Object.values(seoText(locale) ?? {});
    const titles = text.map((meta) => meta.title);
    const descriptions = text.map((meta) => meta.description);
    expect(titles.filter((title, index) => titles.indexOf(title) !== index)).toEqual([]);
    expect(descriptions.filter((d, index) => descriptions.indexOf(d) !== index)).toEqual([]);
  });

  it("no title or description appears twice anywhere on the site", () => {
    const all = locales.flatMap((locale) => Object.values(seoText(locale) ?? {}));
    const texts = all.flatMap((meta) => [meta.title, meta.description]);
    expect(texts.filter((text, index) => texts.indexOf(text) !== index)).toEqual([]);
  });

  it("translates every page: no language copies the English text", () => {
    const english = seoText("en") ?? {};
    for (const locale of locales.filter((l) => l !== "en")) {
      const copied = sitePages.filter(
        (page) => seoText(locale)?.[page]?.description === english[page]?.description,
      );
      expect(copied, locale).toEqual([]);
    }
  });
});

describe("documentTitle", () => {
  it("adds the site name when it fits", () => {
    expect(documentTitle("Kilimanjaro packing list")).toBe(
      "Kilimanjaro packing list · Maua Adventures",
    );
  });

  it("leaves a title alone that names the site or would get too long", () => {
    expect(documentTitle("Contact Maua Adventures in Moshi")).toBe(
      "Contact Maua Adventures in Moshi",
    );
    const long = "Lake Manyara, Ngorongoro and Tarangire safari: 3 days";
    expect(documentTitle(long)).toBe(long);
  });
});

describe("seoHead", () => {
  const meta = { title: "Lemosho Route 8 days", description: "Eight days from the west." };
  const head = seoHead({ path: "/kilimanjaro/lemosho-8-days", meta }, "de");
  const link = (hrefLang: string) =>
    head.links.find((l) => "hrefLang" in l && l.hrefLang === hrefLang);
  const metaContent = (key: string) =>
    head.meta.find(
      (tag) => ("property" in tag && tag.property === key) || ("name" in tag && tag.name === key),
    );

  it("points the canonical at the page in its own language, without a query", () => {
    expect(head.links[0]).toEqual({
      rel: "canonical",
      href: `${siteOrigin}/de/kilimanjaro/lemosho-8-days`,
    });
  });

  it("lists the page in all 20 languages and English as x-default", () => {
    expect(head.links.filter((l) => l.rel === "alternate")).toHaveLength(21);
    expect(link("en")?.href).toBe(`${siteOrigin}/kilimanjaro/lemosho-8-days`);
    expect(link("zh-Hant")?.href).toBe(`${siteOrigin}/zh-Hant/kilimanjaro/lemosho-8-days`);
    expect(link("x-default")?.href).toBe(`${siteOrigin}/kilimanjaro/lemosho-8-days`);
  });

  it("describes the page for link previews with its own image", () => {
    expect(metaContent("og:url")).toMatchObject({
      content: `${siteOrigin}/de/kilimanjaro/lemosho-8-days`,
    });
    expect(metaContent("og:locale")).toMatchObject({ content: "de_DE" });
    expect(metaContent("og:image")).toMatchObject({
      content: `${siteOrigin}/og/kilimanjaro/lemosho-8-days.jpg`,
    });
    expect(metaContent("og:image:width")).toMatchObject({ content: "1200" });
    expect(metaContent("twitter:card")).toMatchObject({ content: "summary_large_image" });
    expect(metaContent("twitter:description")).toMatchObject({ content: meta.description });
  });

  it("writes the structured data as one graph that no text can break out of", () => {
    const withGraph = seoHead(
      { path: "/", meta, structuredData: [{ "@type": "Thing", name: "</script><b>" }] },
      "en",
    );
    expect(withGraph.scripts).toHaveLength(1);
    const json = withGraph.scripts[0]?.children ?? "";
    expect(json).not.toContain("</script>");
    expect(JSON.parse(json)).toEqual({
      "@context": "https://schema.org",
      "@graph": [{ "@type": "Thing", name: "</script><b>" }],
    });
    expect(head.scripts).toEqual([]);
    expect(scriptJson("<")).toBe('"\\u003c"');
  });
});

describe("design previews", () => {
  const meta = { title: "Safaris", description: "Safaris from Moshi." };

  it("are noindex and point canonical and hreflang at the unprefixed page", () => {
    const overrides = seoOverridesFor("/de/kanga/safaris");
    expect(overrides).toEqual({ robots: "noindex" });
    const head = seoHead({ path: "/safaris", meta, overrides }, "de");
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex" });
    expect(head.links[0]?.href).toBe(`${siteOrigin}/de/safaris`);
    for (const link of head.links) {
      expect(link.href).not.toMatch(/kanga|survey|summit-night/u);
    }
  });

  it("leave unprefixed pages indexable", () => {
    expect(seoOverridesFor("/de/safaris")).toEqual({});
    const head = seoHead({ path: "/safaris", meta }, "en");
    expect(head.meta.some((tag) => "name" in tag && tag.name === "robots")).toBe(false);
  });

  it("can point the canonical at another page", () => {
    const head = seoHead({ path: "/x", meta, overrides: { canonicalPath: "/safaris" } }, "fr");
    expect(head.links[0]?.href).toBe(`${siteOrigin}/fr/safaris`);
  });
});

describe("breadcrumbTrail", () => {
  it("leads from home through the sections to the page", () => {
    expect(breadcrumbTrail("/kilimanjaro/preparation/which-route", "Which route")).toEqual([
      { name: "Home", path: "/" },
      { name: "Kilimanjaro", path: "/kilimanjaro" },
      { name: "Prepare for Kilimanjaro", path: "/kilimanjaro/preparation" },
      { name: "Which route", path: "/kilimanjaro/preparation/which-route" },
    ]);
  });

  it("gives top-level pages none, as they show no breadcrumbs", () => {
    expect(breadcrumbTrail("/safaris", "Safaris")).toEqual([]);
    expect(breadcrumbTrail("/", "Home")).toEqual([]);
  });
});
