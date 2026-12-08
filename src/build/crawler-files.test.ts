import { describe, expect, it } from "vitest";
import { sitePages } from "#/lib/site-pages.ts";
import { locales } from "#/paraglide/runtime.js";
import { robotsTxt, sitemapXml, unlistedPages } from "./crawler-files.ts";

const origin = "https://maua.test";

describe("robotsTxt", () => {
  it("allows everything and names the sitemap", () => {
    const robots = robotsTxt(origin);
    expect(robots).toContain("User-agent: *\nAllow: /\n");
    expect(robots).toContain(`Sitemap: ${origin}/sitemap.xml`);
  });

  it("blocks nothing, so crawlers can read the noindex of the lab and the prototypes", () => {
    expect(robotsTxt(origin)).not.toContain("Disallow");
  });
});

describe("sitemapXml", () => {
  const xml = sitemapXml(origin, sitePages, "2026-12-08");
  const urls = xml.split("<url>").slice(1);

  it("lists every listed page once per language", () => {
    const listed = sitePages.filter((page) => !unlistedPages.includes(page));
    expect(urls).toHaveLength(listed.length * locales.length);
    expect(xml).toContain(`<loc>${origin}/</loc>`);
    expect(xml).toContain(`<loc>${origin}/zh-Hant/kilimanjaro/faq</loc>`);
  });

  it("leaves out the legal pages, the lab and the design prototypes", () => {
    expect(xml).not.toContain("/impressum<");
    expect(xml).not.toContain("/datenschutz<");
    expect(xml).not.toContain("/lab");
    expect(xml).not.toContain("/designs");
  });

  it("gives each entry its date and the address of every language plus x-default", () => {
    for (const url of urls) {
      expect(url).toContain("<lastmod>2026-12-08</lastmod>");
      expect(url.match(/<xhtml:link rel="alternate"/gu)).toHaveLength(locales.length + 1);
      expect(url).toContain('hreflang="x-default"');
    }
    const german = urls.find((url) => url.includes(`<loc>${origin}/de/safaris</loc>`));
    expect(german).toContain(`hreflang="en" href="${origin}/safaris"`);
    expect(german).toContain(`hreflang="x-default" href="${origin}/safaris"`);
  });

  it("is a sitemaps.org urlset with the xhtml namespace", () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset')).toBe(true);
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml.trimEnd().endsWith("</urlset>")).toBe(true);
  });
});
