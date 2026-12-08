import { expect, test as it } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

it("the home page introduces Maua Adventures", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Maua Adventures/u);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Maua Adventures home" }),
  ).toBeVisible();
  await expectNoA11yViolations(page);
});

it("the home page fits a 360 px wide phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});

it("no request leaves the origin", async ({ page, baseURL }) => {
  const foreign: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith("http") && url.origin !== new URL(baseURL ?? "").origin) {
      foreign.push(request.url());
    }
  });
  await page.goto("/");
  await waitForHydration(page);
  expect(foreign).toEqual([]);
});

it("an unknown address answers 404 with the not-found page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
