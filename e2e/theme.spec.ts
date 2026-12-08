import { expect, test as it, type Page } from "@playwright/test";
import { expectNoA11yViolations, horizontalOverflow, waitForHydration } from "./helpers.ts";

/** The page background as sRGB channels, read by painting the computed colour on a canvas. */
function backgroundRgb(page: Page): Promise<number[]> {
  return page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (context === null) {
      return [];
    }
    context.fillStyle = getComputedStyle(document.body).backgroundColor;
    context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
  });
}

function theme(page: Page): Promise<string | null> {
  return page.evaluate(() => document.documentElement.getAttribute("data-theme"));
}

function storedTheme(page: Page): Promise<string | null> {
  return page.evaluate(() => localStorage.getItem("maua-theme"));
}

const darkSwitch = (page: Page) => page.getByRole("switch", { name: "Dark mode" });

it("follows a dark operating system until the visitor picks", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await waitForHydration(page);
  expect(await theme(page)).toBe("dark");
  await expect(darkSwitch(page)).toBeChecked();
  expect(await storedTheme(page)).toBeNull();
});

it("paints dark before any app script runs", async ({ page }) => {
  // Without the bundles only the inline head script can set the theme.
  await page.route("**/assets/**/*.js", (route) => route.abort());
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  expect(await theme(page)).toBe("dark");
  const [red = 255, green = 255, blue = 255] = await backgroundRgb(page);
  expect(Math.max(red, green, blue)).toBeLessThan(40);
});

it("paints a pinned light mode before any app script runs, against a dark system", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("maua-theme", "light"));
  await page.route("**/assets/**/*.js", (route) => route.abort());
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  expect(await theme(page)).toBe("light");
  const [red = 0, green = 0, blue = 0] = await backgroundRgb(page);
  expect(Math.min(red, green, blue)).toBeGreaterThan(240);
});

it("a click pins the mode, and it survives a reload against the system", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await waitForHydration(page);
  await expect(darkSwitch(page)).not.toBeChecked();
  await darkSwitch(page).click();
  await expect(darkSwitch(page)).toBeChecked();
  expect(await theme(page)).toBe("dark");
  expect(await storedTheme(page)).toBe("dark");

  await page.reload();
  await waitForHydration(page);
  expect(await theme(page)).toBe("dark");
  await expect(darkSwitch(page)).toBeChecked();

  // Pinned: a change of the system setting no longer moves the page.
  await page.emulateMedia({ colorScheme: "dark" });
  await page.emulateMedia({ colorScheme: "light" });
  expect(await theme(page)).toBe("dark");
});

it("an unpinned page follows a live change of the system setting", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await waitForHydration(page);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(darkSwitch(page)).toBeChecked();
});

it("the arrow keys move the thumb the way they point, also right to left", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/ar");
  await waitForHydration(page);
  const toggle = page.getByRole("switch");
  await toggle.focus();
  await page.keyboard.press("ArrowRight");
  await expect(toggle).toBeChecked();
  await page.keyboard.press("ArrowRight");
  await expect(toggle).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await expect(toggle).not.toBeChecked();
  expect(await storedTheme(page)).toBe("light");
});

it("the dark page passes the accessibility check", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await waitForHydration(page);
  expect(await theme(page)).toBe("dark");
  await expectNoA11yViolations(page);
});

it("the header keeps both switches on a 360 px wide phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await waitForHydration(page);
  await expect(darkSwitch(page)).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: /Language/u })).toBeInViewport({ ratio: 1 });
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
});

it("the head names a browser colour for each system scheme", async ({ page }) => {
  await page.goto("/");
  const metas = page.locator('meta[name="theme-color"]');
  await expect(metas).toHaveCount(2);
  await expect(metas.first()).toHaveAttribute("media", "(prefers-color-scheme: light)");
  await expect(metas.last()).toHaveAttribute("media", "(prefers-color-scheme: dark)");
});
