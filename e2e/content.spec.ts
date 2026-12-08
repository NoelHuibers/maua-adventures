import { expect, test as it } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

/** One page of every type, for the accessibility and phone-width checks. */
const pageTypes = [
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
];

for (const path of pageTypes) {
  it(`${path} has no accessibility violations and fits a 360 px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
    await expectNoA11yViolations(page);
  });
}

it("the overview compares every route and links to each climb", async ({ page }) => {
  await page.goto("/kilimanjaro");
  await expect(page.locator('[data-slot="mountain-3d"]')).toBeVisible();
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "Northern Circuit, 9 days" }).first()).toBeAttached();
  await main
    .getByRole("link", { name: "Machame Route, 7 days" })
    .filter({ visible: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/kilimanjaro\/machame-7-days$/u);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Machame Route, 7 days");
});

it("a route page shows the facts, the altitude profile, every day and the prices", async ({
  page,
}) => {
  await page.goto("/kilimanjaro/lemosho-8-days");
  await expect(page).toHaveTitle("Lemosho Route 8 days: Kilimanjaro climb · Maua Adventures");
  const breadcrumbs = page.getByRole("navigation", { name: "Breadcrumbs" });
  await expect(breadcrumbs.getByRole("link", { name: "Kilimanjaro" })).toHaveAttribute(
    "href",
    "/kilimanjaro",
  );
  // The readout starts at the summit.
  await expect(page.getByText("Day 8: Uhuru Peak, 5,895 m")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Altitude profile" })).toBeVisible();
  await expect(page.getByRole("slider", { name: /Altitude profile/u })).toBeAttached();
  const days = page.getByRole("heading", { level: 3 }).filter({ hasText: /to|Arrival|Departure/u });
  await expect(days).toHaveCount(10);
  await expect(page.getByRole("table", { name: /Price per person/u })).toContainText("USD 2,155");
  await expect(page.getByRole("heading", { name: "Included", exact: true })).toBeVisible();
});

it("the German route page reads in German, long text included", async ({ page }) => {
  await page.goto("/de/kilimanjaro/lemosho-8-days");
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Lemosho-Route, 8 Tage");
  await expect(
    page.getByText(/Die Lemosho-Route gehört zu unseren Lieblingsrouten/u),
  ).toBeVisible();
});

it("the main navigation reaches every section on a wide screen", async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.goto("/");
  await waitForHydration(page);
  const nav = page.getByRole("banner").getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Kilimanjaro" }).click();
  await expect(page).toHaveURL(/\/kilimanjaro$/u);
  await nav.getByRole("link", { name: "Safaris" }).click();
  await expect(page).toHaveURL(/\/safaris$/u);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Safaris");
  await nav.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact$/u);
});

it("the mobile menu opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await waitForHydration(page);
  const button = page.getByRole("button", { name: "Menu" });
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Packing list" }).click();
  await expect(page).toHaveURL(/\/kilimanjaro\/packing-list$/u);
  await expect(menu).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
});

it("the footer links the routes, the trips and every way to reach Maua", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "All routes compared" })).toHaveAttribute(
    "href",
    "/kilimanjaro",
  );
  await expect(footer.getByRole("link", { name: "Safaris" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Instagram" })).toBeVisible();
  await expect(footer).toContainText("info@mauaadventures.com");
  await expect(footer).toContainText("+255 764 572 961");
  await expect(page.locator("body")).not.toContainText("mboni");
});
