// Writes the files crawlers and link previews read into the client build: robots.txt,
// sitemap.xml and one social image per page under /og/. Everything comes from the page list and
// the English content, so the files cannot drift from the pages; nothing runs at request time.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Plugin } from "vite";
import { robotsTxt, sitemapXml } from "#/build/crawler-files.ts";
import { ogCards } from "#/build/og-cards.ts";
import type { SeoText, TourText } from "#/content/text.ts";
import { ogImagePath } from "#/lib/page-urls.ts";
import { cardFonts, renderCard } from "./og-image.ts";

const isoDate = /^\d{4}-\d{2}-\d{2}$/u;
const tourPage = /^\/(?:treks|safaris|day-trips)\/[^/]+$/u;

async function readJson<T>(path: string): Promise<T> {
  const value: T = JSON.parse(await readFile(path, "utf8"));
  return value;
}

/**
 * The day the words or facts of the pages last changed: the date of the last commit to the
 * content or the messages. A shallow clone without that commit falls back to the build day.
 */
export function contentDate(root: string, buildDate: string): string {
  try {
    const date = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", "src/content", "messages"],
      {
        cwd: root,
        encoding: "utf8",
      },
    ).trim();
    return isoDate.test(date) ? date : buildDate;
  } catch {
    return buildDate;
  }
}

async function tourTitles(root: string, pages: readonly string[]): Promise<Record<string, string>> {
  const tours = pages.filter((page) => tourPage.test(page));
  const entries = await Promise.all(
    tours.map(async (page): Promise<[string, string]> => {
      const text = await readJson<TourText>(join(root, "src/content/locales/en", `${page}.json`));
      return [page, text.title];
    }),
  );
  return Object.fromEntries(entries);
}

type Options = {
  readonly root: string;
  readonly origin: string;
  readonly pages: readonly string[];
  readonly lastmod: string;
};

/** The Vite plugin that adds robots.txt, sitemap.xml and the social images to the build. */
export function crawlerFiles({ root, origin, pages, lastmod }: Options): Plugin {
  return {
    name: "maua:crawler-files",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    async generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robotsTxt(origin) });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: sitemapXml(origin, pages, lastmod),
      });
      const seo = await readJson<SeoText>(join(root, "src/content/locales/en/seo.json"));
      const cards = ogCards(pages, seo, await tourTitles(root, pages));
      const fonts = await cardFonts(root, cards);
      const images = await Promise.all(
        cards.map(async (card) => ({ card, source: await renderCard(root, card, fonts) })),
      );
      for (const { card, source } of images) {
        this.emitFile({ type: "asset", fileName: ogImagePath(card.path).slice(1), source });
      }
    },
  };
}
