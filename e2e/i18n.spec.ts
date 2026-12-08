import { expect, test as it, type Page } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

const locales = [
  "en",
  "de",
  "fr",
  "it",
  "es",
  "pt",
  "nl",
  "pl",
  "tr",
  "ru",
  "uk",
  "ar",
  "hi",
  "id",
  "vi",
  "th",
  "ja",
  "ko",
  "zh",
  "zh-Hant",
];

async function openLanguagePanel(page: Page, label = "Language"): Promise<void> {
  await waitForHydration(page);
  await page.getByRole("button", { name: label }).click();
}

it("every language has its home page with the right lang and dir", async ({ request }) => {
  const pages = await Promise.all(
    locales.map(async (locale) => {
      const path = locale === "en" ? "/" : `/${locale}`;
      const response = await request.get(path, { maxRedirects: 0 });
      return { locale, path, status: response.status(), html: await response.text() };
    }),
  );
  for (const { locale, path, status, html } of pages) {
    expect(status, path).toBe(200);
    const dir = locale === "ar" ? "rtl" : "ltr";
    expect(html, path).toContain(`dir="${dir}" lang="${locale}">`);
  }
});

it("switching the language keeps the path and the query", async ({ page }) => {
  await page.goto("/de/no-such-page?ref=test");
  await openLanguagePanel(page, "Sprache");
  await page.getByRole("link", { name: "日本語" }).click();
  await expect(page).toHaveURL(/\/ja\/no-such-page\?ref=test$/u);
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");

  await openLanguagePanel(page, "言語");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/no-such-page\?ref=test$/u);
});

it("switching the language remembers it in a cookie for a year", async ({ page, context }) => {
  await page.goto("/");
  await openLanguagePanel(page);
  await page.getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de$/u);
  const cookie = (await context.cookies()).find((c) => c.name === "maua-locale");
  expect(cookie?.value).toBe("de");
  const days = ((cookie?.expires ?? 0) - Date.now() / 1000) / 86_400;
  expect(days).toBeGreaterThan(360);
});

it("the panel lists all 20 languages, marks the current one and closes on Escape", async ({
  page,
}) => {
  await page.goto("/fr");
  await openLanguagePanel(page, "Langue");
  // Scoped to the panel: the language suggestion note links with hreflang too.
  const links = page.getByRole("dialog").locator("a[hreflang]");
  await expect(links).toHaveCount(20);
  await expect(page.getByRole("link", { name: "Français" })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(page.getByRole("link", { name: "العربية" })).toHaveAttribute("hreflang", "ar");
  await expectNoA11yViolations(page);
  await page.keyboard.press("Escape");
  await expect(links).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Langue" })).toBeFocused();
});

it("the panel closes on a click outside", async ({ page }) => {
  await page.goto("/");
  await openLanguagePanel(page);
  await expect(page.getByRole("link", { name: "Deutsch" })).toBeVisible();
  await page.mouse.click(4, 600);
  await expect(page.getByRole("link", { name: "Deutsch" })).toHaveCount(0);
});

it("Arabic pages are right to left and pass axe", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expectNoA11yViolations(page);
});

it("Latin pages download no CJK, Arabic, Thai or Devanagari fonts", async ({ page }) => {
  const fonts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") {
      fonts.push(request.url());
    }
  });
  await page.goto("/");
  await openLanguagePanel(page);
  await expect(page.getByRole("link", { name: "日本語" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(fonts.filter((url) => url.includes("noto-sans"))).toEqual([]);
});

it("a Japanese page loads the Japanese font", async ({ page }) => {
  const fonts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") {
      fonts.push(request.url());
    }
  });
  await page.goto("/ja");
  await page.evaluate(() => document.fonts.ready);
  expect(fonts.some((url) => url.includes("noto-sans-jp"))).toBe(true);
});

it("an Arabic page preloads its font's Arabic and Latin letters, no design font", async ({
  page,
}) => {
  const fonts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") {
      fonts.push(request.url());
    }
  });
  await page.goto("/ar");
  await page.evaluate(() => document.fonts.ready);
  const preloads = page.locator('link[rel="preload"][as="font"]');
  await expect(preloads).toHaveCount(2);
  await expect(preloads.first()).toHaveAttribute("href", /noto-sans-arabic-arabic/u);
  await expect(preloads.last()).toHaveAttribute("href", /noto-sans-arabic-latin/u);
  expect(fonts.filter((url) => /unbounded|onest/u.test(url))).toEqual([]);
});

it("a page's scripts carry the words of its own language only", async ({ page }) => {
  const scripts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "script" && request.url().startsWith("http")) {
      scripts.push(request.url());
    }
  });
  await page.goto("/de");
  await waitForHydration(page);
  await expect(page.getByRole("link", { name: "Zum Inhalt springen" })).toBeAttached();
  // The language panel's own script loads late; open it so that script counts too.
  await openLanguagePanel(page, "Sprache");
  await expect(page.getByRole("link", { name: "Français" })).toBeVisible();
  const bodies = scripts.map(async (url) => await (await page.request.get(url)).text());
  const code = (await Promise.all(bodies)).join("\n");
  expect(code).not.toContain("Aller au contenu");
  expect(code).not.toContain("Zum Inhalt springen");
});

for (const [path, label] of [
  ["/de", "Sprache"],
  ["/ru", "Язык"],
  ["/vi", "Ngôn ngữ"],
  ["/ar", "اللغة"],
] as const) {
  it(`the header and open panel of ${path} fit a 360 px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
    await openLanguagePanel(page, label);
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
  });
}

it.describe("language redirect", () => {
  it("serves the page asked for whatever the browser's language", async ({ request }) => {
    const response = await request.get("/kilimanjaro", {
      headers: { "accept-language": "pl-PL,pl;q=0.9,en;q=0.5" },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(200);
  });

  it("follows a language picked before", async ({ request }) => {
    const response = await request.get("/?a=1", {
      headers: { "accept-language": "de", cookie: "maua-locale=ko" },
      maxRedirects: 0,
    });
    expect(response.headers()["location"]).toBe("/ko?a=1");
  });

  it("leaves navigation inside the site alone", async ({ request }) => {
    const response = await request.get("/", {
      headers: { "accept-language": "de", "sec-fetch-site": "same-origin" },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(200);
  });

  it("redirects /en and trailing slashes for good", async ({ request }) => {
    const en = await request.get("/en", { maxRedirects: 0 });
    expect(en.status()).toBe(301);
    expect(en.headers()["location"]).toBe("/");
    const slash = await request.get("/de/", { maxRedirects: 0 });
    expect(slash.status()).toBe(301);
    expect(slash.headers()["location"]).toBe("/de");
  });
});
