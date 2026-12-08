import { expect, test as it } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

const section = ".mtn-section";

it("shows the contour still and every route without WebGL", async ({ page }) => {
  // Headless Chromium only has a software renderer, which the page turns down by default.
  await page.goto("/lab/mountain");
  await waitForHydration(page);
  const mountain = page.locator(section);
  await expect(mountain.getByRole("img", { name: /Lemosho/u })).toBeVisible();
  await expect(mountain.locator('[data-stage="still"]')).toBeVisible();
  const list = mountain.getByRole("group", { name: "Routes up Kilimanjaro" });
  await expect(list.getByRole("button")).toHaveText([
    "Lemosho",
    "Machame",
    "Marangu",
    "Shira",
    "Rongai",
    "Umbwe",
    "Northern Circuit",
  ]);
  await expect(mountain.getByRole("link", { name: "© OpenStreetMap contributors" })).toBeVisible();
  expect(await horizontalOverflow(page)).toBe(0);
  await expectNoA11yViolations(page);
});

it("picking a route in the list opens its card with links in the page's language", async ({
  page,
}) => {
  await page.goto("/de/lab/mountain");
  await waitForHydration(page);
  const mountain = page.locator(section);
  const machame = mountain.getByRole("button", { name: "Machame" });
  await machame.click();
  await expect(machame).toHaveAttribute("aria-pressed", "true");
  await expect(mountain.getByRole("heading", { level: 3, name: "Machame" })).toBeVisible();
  await expect(mountain.locator(".mtn-poster")).toHaveAttribute("data-focus", "machame");
  const open = mountain.getByRole("link", { name: "Route öffnen" });
  await expect(open).toHaveAttribute("href", "/de/kilimanjaro/machame-7-days");
  await expect(mountain.getByRole("link", { name: /Machame.*6/u })).toHaveAttribute(
    "href",
    "/de/kilimanjaro/machame-6-days",
  );
  await machame.click();
  await expect(machame).toHaveAttribute("aria-pressed", "false");
  await expectNoA11yViolations(page);
});

it("switches between the three looks", async ({ page }) => {
  await page.goto("/lab/mountain");
  await waitForHydration(page);
  const looks = page.getByRole("group", { name: "Look" });
  await looks.getByRole("button", { name: "Survey sheet" }).click();
  await expect(page).toHaveURL(/preset=b/u);
  await expect(page.locator(section)).toHaveAttribute("data-mountain", "b");
  await looks.getByRole("button", { name: "Summit night" }).click();
  await expect(page.locator(section)).toHaveAttribute("data-mountain", "c");
  await expectNoA11yViolations(page);
});

it("runs the 3D scene where WebGL is allowed", async ({ page }) => {
  it.setTimeout(120_000);
  await page.goto("/lab/mountain?gl=software");
  await waitForHydration(page);
  const mountain = page.locator(section);
  await mountain.scrollIntoViewIfNeeded();
  await expect(mountain.locator("canvas")).toBeVisible({ timeout: 90_000 });
  await expect(mountain.locator('[data-stage="3d"]')).toBeVisible({ timeout: 90_000 });
  await expect(mountain).toHaveAttribute("data-mode", "scroll");
  // The still stays in the page for screen readers and as the fallback.
  await expect(mountain.getByRole("img", { name: /Lemosho/u })).toBeAttached();
  await expectNoA11yViolations(page);
});

it("the Kilimanjaro page carries the mountain, and its route links open the climbs", async ({
  page,
}) => {
  await page.goto("/kilimanjaro");
  await waitForHydration(page);
  const mountain = page.locator(`[data-slot="mountain-3d"] ${section}`);
  // Unprefixed pages are in Kanga, so the mountain is too.
  await expect(mountain).toHaveAttribute("data-mountain", "a");
  await mountain.getByRole("button", { name: "Lemosho" }).click();
  await mountain.getByRole("link", { name: "Open route" }).click();
  await expect(page).toHaveURL(/\/kilimanjaro\/lemosho-8-days$/u);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Lemosho");
  await expectNoA11yViolations(page);
});
