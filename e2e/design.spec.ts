import { expect, test as it, type Page } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

/** Each design site: its path, `data-design` and the first words of its home's title. */
const sites = [
  { path: "/kanga", design: "a", name: "Kanga", title: /Pole pole ndio mwendo/iu },
  { path: "/survey", design: "b", name: "Survey sheet", title: /Seven routes up Kilimanjaro/u },
  { path: "/summit-night", design: "c", name: "Summit night", title: /We start at midnight/iu },
] as const;

const design = (page: Page) => page.locator("html").getAttribute("data-design");

it("pages without a design prefix are Kanga and are indexed", async ({ page }) => {
  await page.goto("/");
  expect(await design(page)).toBe("a");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Pole pole/iu);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

for (const site of sites) {
  it(`${site.path} renders its own home, server-side and not indexed`, async ({ page }) => {
    // Without the bundles only the server's HTML can name the design.
    await page.route("**/assets/**/*.js", (route) => route.abort());
    await page.goto(site.path);
    expect(await design(page)).toBe(site.design);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(site.title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/u);
  });

  it(`${site.path} fits a 360 px wide phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(site.path);
    await waitForHydration(page);
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
  });

  for (const scheme of ["light", "dark"] as const) {
    it(`${site.path} passes the accessibility check in ${scheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(site.path);
      await waitForHydration(page);
      await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
      await expectNoA11yViolations(page);
    });
  }
}

it("links stay inside the design and the language", async ({ page }) => {
  await page.goto("/de/survey");
  await waitForHydration(page);
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Safaris" })).toHaveAttribute(
    "href",
    "/de/survey/safaris",
  );
  await page.getByRole("button", { name: /Sprache/u }).click();
  // The language panel, and the note that offers an English browser the English page.
  const english = page.getByRole("link", { name: /English/u });
  await expect(english).toHaveCount(2);
  await expect(english.first()).toHaveAttribute("href", "/survey");
  await expect(english.last()).toHaveAttribute("href", "/survey");
});

it("the menu's Design section opens the same page in another design", async ({ page }) => {
  await page.goto("/survey/kilimanjaro");
  await waitForHydration(page);
  await page.getByRole("button", { name: "Menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.getByRole("link", { name: /Survey sheet/u })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(menu.getByRole("link", { name: /Kanga/u })).toHaveAttribute(
    "href",
    "/kanga/kilimanjaro",
  );
  await menu.getByRole("link", { name: /Summit night/u }).click();
  await expect(page).toHaveURL(/\/summit-night\/kilimanjaro$/u);
  expect(await design(page)).toBe("c");
  await expect(page.locator('[data-slot="mountain-3d"] [data-mountain]').first()).toHaveAttribute(
    "data-mountain",
    "c",
  );
  await expectNoA11yViolations(page);
});

it("a route page in a design draws its mountain in that design", async ({ page }) => {
  await page.goto("/summit-night/kilimanjaro/lemosho-8-days");
  await waitForHydration(page);
  expect(await design(page)).toBe("c");
  await expect(page.locator('main [data-mountain="c"]').first()).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Lemosho");
  await expectNoA11yViolations(page);
});
