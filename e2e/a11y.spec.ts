import { expect, test as it, type Page } from "@playwright/test";
import { locales, localizeHref } from "../src/paraglide/runtime.js";
import {
  a11yViolations,
  clippedContent,
  horizontalOverflow,
  inSequence,
  undersizedTargets,
} from "./helpers.ts";

/**
 * Issue #12: every page type in both themes, the three designs and right to left, checked by
 * axe, for one `<h1>` and the landmarks, for horizontal scroll from 320 px (200 % zoom) to a
 * desktop, and for targets of at least 24 px. Each test walks a list of pages in one browser
 * tab, so the whole matrix stays a handful of tests (desktop project only, see the config).
 */
const pageTypes = [
  "/",
  "/kilimanjaro",
  "/kilimanjaro/lemosho-8-days",
  "/kilimanjaro/faq",
  "/kilimanjaro/packing-list",
  "/kilimanjaro/preparation",
  "/kilimanjaro/preparation/when-to-climb",
  "/kilimanjaro/join-a-group",
  "/treks",
  "/treks/mount-meru-4-days",
  "/safaris",
  "/safaris/wildebeest-migration-8-days",
  "/day-trips",
  "/day-trips/materuni-waterfalls",
  "/zanzibar",
  "/about",
  "/community",
  "/travel-documents",
  "/terms",
  "/contact",
  "/impressum",
  "/datenschutz",
  "/no-such-page",
];

/** The pages whose look differs most between the designs. */
const designPages = ["/", "/kilimanjaro", "/kilimanjaro/lemosho-8-days", "/safaris", "/contact"];

/** A page under a language or design prefix: `/ar` + `/kilimanjaro`, `/survey` + `/`. */
const under = (prefix: string, page: string) => (page === "/" ? prefix : `${prefix}${page}`);

const bothModes = ["light", "dark"] as const;

/** Colours are the same in every language, so the languages are checked in light mode only. */
const groups = [
  { name: "every page type", paths: pageTypes, schemes: bothModes },
  {
    name: "every page type, right to left",
    paths: pageTypes.map((page) => under("/ar", page)),
    schemes: ["light"] as const,
  },
  {
    name: "Survey sheet and Summit night",
    paths: ["/survey", "/summit-night"].flatMap((design) =>
      designPages.map((page) => under(design, page)),
    ),
    schemes: bothModes,
  },
  {
    name: "German, Japanese and Thai",
    paths: ["/de", "/ja", "/th"].flatMap((locale) => [
      ...["", "/survey", "/summit-night"].map((design) => `${locale}${design}`),
      `${locale}/kilimanjaro/lemosho-8-days`,
    ]),
    schemes: ["light"] as const,
  },
];

/** The structure every page shares: one `<h1>`, the landmarks, and a `lang` and `dir`. */
function structure(page: Page) {
  return page.evaluate(() => ({
    h1: document.querySelectorAll("h1").length,
    landmarks: ["header", "main", "footer"].filter((tag) => document.querySelector(tag) === null),
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
  }));
}

it.describe.configure({ timeout: 180_000 });

const widths = [320, 360, 390, 768, 1440];

for (const { name, paths, schemes } of groups) {
  for (const scheme of schemes) {
    it(`${name} pass axe with WCAG 2.2 AA in ${scheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      const found: Record<string, unknown> = {};
      await inSequence(paths, async (path) => {
        await page.goto(path);
        await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
        const violations = await a11yViolations(page);
        const { h1, landmarks, lang, dir } = await structure(page);
        if (violations.length > 0 || h1 !== 1 || landmarks.length > 0) {
          found[path] = { violations, h1, missing: landmarks };
        }
        expect(lang, path).not.toBe("");
        expect(dir, path).toBe(path.startsWith("/ar") ? "rtl" : "ltr");
      });
      expect(found).toEqual({});
    });
  }

  it(`${name} fit every width from 320 px with targets of 24 px or more`, async ({ page }) => {
    const found: Record<string, string[]> = {};
    await inSequence(paths, async (path) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(path);
      await inSequence(widths, async (width) => {
        await page.setViewportSize({ width, height: width < 768 ? 740 : 1024 });
        const problems = [...(await undersizedTargets(page)), ...(await clippedContent(page))];
        const overflow = await horizontalOverflow(page);
        if (overflow > 0) {
          problems.push(`${overflow} px wider than the screen`);
        }
        if (problems.length > 0) {
          found[`${path} at ${width} px`] = problems;
        }
      });
    });
    expect(found).toEqual({});
  });
}

it("the open booking sheet passes axe in both modes", async ({ page }) => {
  await inSequence(["light", "dark"] as const, async (scheme) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/kilimanjaro/lemosho-8-days?book=1");
    await expect(page.getByRole("dialog", { name: "Book your trip" })).toBeVisible();
    expect(await a11yViolations(page), scheme).toEqual([]);
  });
});

/** The header buttons, the route list and the ways to reach Maua in the footer. */
const mainControls = [
  ".site-header button",
  ".mtn-route-list button",
  ".site-footer a[href^='https://wa.me']",
  ".site-footer a[href^='tel:']",
  ".site-footer a[href^='mailto:']",
  ".site-footer .footer-social",
].join(", ");

it("the main controls are 44 px on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const found: Record<string, string[]> = {};
  await inSequence(["/", "/survey", "/summit-night"], async (site) => {
    await page.goto(site);
    const small = await page.locator(mainControls).evaluateAll((controls) =>
      controls.flatMap((control) => {
        const { width, height } = control.getBoundingClientRect();
        const name = control.getAttribute("aria-label") ?? control.textContent ?? "";
        return width < 44 || height < 44 ? [`"${name.trim()}" ${width}×${height}`] : [];
      }),
    );
    expect(await page.locator(mainControls).count()).toBeGreaterThan(10);
    if (small.length > 0) {
      found[site] = small;
    }
  });
  expect(found).toEqual({});
});

it("the header's links fit beside the wordmark and the switches in every language", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 400 });
  const found: string[] = [];
  const homes = locales.flatMap((locale) =>
    ["", "/survey", "/summit-night"].map((design) => localizeHref(design || "/", { locale })),
  );
  await inSequence(homes, async (home) => {
    await page.goto(home);
    const clash = await page.evaluate(() => {
      const links = [...document.querySelectorAll(".site-header nav li")];
      const parts = [...document.querySelectorAll(".site-header .header-plate:not(nav)")];
      const boxes = parts.map((part) => part.getBoundingClientRect());
      const last = links.at(-1)?.getBoundingClientRect();
      const first = links.at(0)?.getBoundingClientRect();
      return [first, last].some(
        (link) =>
          link !== undefined && boxes.some((box) => link.left < box.right && box.left < link.right),
      );
    });
    if (clash) {
      found.push(home);
    }
  });
  expect(found).toEqual([]);
});

it("every link to WhatsApp says so in its name", async ({ page }) => {
  const unnamed: string[] = [];
  await inSequence(["/", "/survey", "/summit-night", "/contact"], async (path) => {
    await page.goto(path);
    const links = page.locator("a[href^='https://wa.me/']");
    expect(await links.count()).toBeGreaterThan(0);
    const names = await links.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("aria-label") ?? element.textContent ?? ""),
    );
    unnamed.push(...names.filter((name) => !name.includes("WhatsApp")).map((n) => `${path}: ${n}`));
  });
  expect(unnamed).toEqual([]);
});
