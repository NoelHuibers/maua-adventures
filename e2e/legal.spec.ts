import { expect, test as it } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

it("the footer links to both legal pages in the page's language", async ({ page, context }) => {
  // A German reader, so the language suggestion does not cover the footer on a phone.
  await context.addCookies([{ name: "maua-locale", value: "de", url: "http://127.0.0.1" }]);
  await page.goto("/de");
  await waitForHydration(page);
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "Impressum" })).toHaveAttribute(
    "href",
    "/de/impressum",
  );
  await footer.getByRole("link", { name: "Datenschutz" }).click();
  await expect(page).toHaveURL(/\/de\/datenschutz$/u);
  await expect(page.getByRole("heading", { level: 1, name: "Datenschutz" })).toBeVisible();
});

it("the Impressum names the operator, German first and binding, then English", async ({ page }) => {
  await page.goto("/impressum");
  await expect(page).toHaveTitle("Legal notice · Maua Adventures");
  const german = page.locator('[lang="de"]');
  const english = page.locator('[lang="en"]:not(html)');
  await expect(german.getByRole("heading", { name: "Angaben gemäß § 5 DDG" })).toBeVisible();
  await expect(german).toContainText("Noel Huibers");
  await expect(english.getByText("English version")).toBeVisible();
  await expect(english).toContainText("+49 157 9234 1658");
  const [germanTop, englishTop] = await Promise.all([german.boundingBox(), english.boundingBox()]);
  expect(germanTop?.y ?? 0).toBeLessThan(englishTop?.y ?? 0);
  await expect(german.getByRole("link", { name: "maua@huibers.io" })).toHaveAttribute(
    "href",
    "mailto:maua@huibers.io",
  );
  await expectNoA11yViolations(page);
});

it("the privacy policy describes what this site stores and who hosts it", async ({ page }) => {
  await page.goto("/datenschutz");
  const german = page.locator('[lang="de"]');
  await Promise.all(
    ["Vercel Inc.", "maua-locale", "maua-theme", "WhatsApp", "§ 25 Abs. 2"].map((fact) =>
      expect(german).toContainText(fact),
    ),
  );
  await expect(page.locator("main")).not.toContainText("Fly.io");
  await expectNoA11yViolations(page);
});

it("other languages translate the page chrome and keep the legal text", async ({ page }) => {
  await page.goto("/ja/impressum");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("運営者情報");
  await expect(page.getByText("英語版")).toBeVisible();
  await expect(page.locator('[lang="de"]')).toContainText("Noel Huibers");
});

it("the legal text stays left to right on Arabic pages", async ({ page }) => {
  await page.goto("/ar/datenschutz");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator('[lang="de"]')).toHaveAttribute("dir", "ltr");
  await expectNoA11yViolations(page);
});

it("the privacy policy fits a 360 px wide phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/datenschutz");
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});
