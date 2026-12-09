import { expect, test as it, type Locator, type Page } from "@playwright/test";
import { expectNoA11yViolations, inSequence, waitForHydration } from "./helpers.ts";

/** Presses `key` until `target` has the focus, at most `limit` times. */
async function pressUntilFocused(page: Page, target: Locator, limit: number, key: string) {
  const focused = await target.evaluate((element) => element === document.activeElement);
  if (focused || limit === 0) {
    return;
  }
  await page.keyboard.press(key);
  await pressUntilFocused(page, target, limit - 1, key);
}

/** Tabs (or presses `key`) to `target` and fails when it never gets the focus. */
async function tabTo(page: Page, target: Locator, limit = 40, key = "Tab"): Promise<void> {
  await pressUntilFocused(page, target, limit, key);
  await expect(target).toBeFocused();
}

/** Whether the focused element draws an outline or a ring, or its card does. */
function focusShows(page: Page) {
  return page.evaluate(() => {
    const element = document.activeElement;
    if (element === null || element === document.body) {
      return "nothing focused";
    }
    const drawn = [element, element.closest("article")].some((box) => {
      if (box === null) {
        return false;
      }
      const style = getComputedStyle(box);
      const outline = style.outlineStyle !== "none" && Number.parseFloat(style.outlineWidth) >= 1;
      return outline || style.boxShadow !== "none";
    });
    const name = element.getAttribute("aria-label") ?? element.textContent ?? "";
    return drawn ? "" : `${element.tagName} "${name.trim().slice(0, 40)}"`;
  });
}

it("the skip link comes first and lands in the main content", async ({ page }) => {
  await page.goto("/");
  await waitForHydration(page);
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/u);
  await page.keyboard.press("Tab");
  await expect(page.locator("main :focus")).toHaveCount(1);
});

for (const key of ["Enter", "Space"]) {
  it(`the menu opens with ${key}, keeps the focus inside and gives it back on Escape`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await waitForHydration(page);
    const button = page.getByRole("button", { name: "Menu" });
    await button.focus();
    await page.keyboard.press(key);
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    const inside = menu.locator(":focus");
    await expect(inside).toHaveCount(1);
    const stops = await menu.locator("a, button").count();
    // Once round and a few more: the focus wraps instead of leaving the sheet.
    await inSequence(Array.from({ length: stops + 3 }), async () => {
      await page.keyboard.press("Tab");
      await expect(inside).toHaveCount(1);
    });
    await page.keyboard.press("Shift+Tab");
    await expect(inside).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Menu" })).toBeFocused();
  });
}

it("the language and theme switches work from the keyboard", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await waitForHydration(page);
  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(toggle).toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: /Language/u }).focus();
  await page.keyboard.press("Enter");
  const panel = page.getByRole("dialog");
  await expect(panel.locator(":focus")).toHaveCount(1);
  await tabTo(page, panel.getByRole("link", { name: "Deutsch" }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/de$/u);
});

it("a route on the mountain is picked and opened from the keyboard, then booked", async ({
  page,
}) => {
  await page.goto("/kilimanjaro");
  await waitForHydration(page);
  const routes = page.getByRole("group", { name: "Routes up Kilimanjaro" });
  const lemosho = routes.getByRole("button", { name: "Lemosho" });
  const machame = routes.getByRole("button", { name: "Machame" });
  await tabTo(page, lemosho, 80);
  // One stop for the whole list; the arrows move inside it.
  await page.keyboard.press("ArrowRight");
  await expect(machame).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(machame).toHaveAttribute("aria-pressed", "true");
  const mountain = page.locator('[data-slot="mountain-3d"]');
  await expect(mountain.getByRole("heading", { level: 3, name: "Machame" })).toBeVisible();
  // The route's card sits just before the list.
  await tabTo(page, mountain.getByRole("link", { name: "Open route" }), 6, "Shift+Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/kilimanjaro\/machame-7-days$/u);
  await waitForHydration(page);

  const book = page.getByRole("button", { name: "Book this trip" }).first();
  await book.focus();
  await page.keyboard.press("Enter");
  const sheet = page.getByRole("dialog", { name: "Book your trip" });
  await expect(sheet.locator(":focus")).toHaveCount(1);
  // At the smallest group the button stays focusable, so the focus does not drop out.
  const fewer = sheet.getByRole("button", { name: "One person fewer" });
  await fewer.focus();
  await page.keyboard.press("Enter");
  await expect(sheet.getByLabel("Group size")).toHaveValue("1");
  await expect(fewer).toBeFocused();
  await expect(fewer).toHaveAttribute("aria-disabled", "true");
  await expect(sheet).toContainText("for a group size of 1");
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(book).toBeFocused();
  await expectNoA11yViolations(page);
});

/**
 * Tabs through the page from the top until the focus leaves the page or comes round again, and
 * lists the stops that show no focus.
 */
async function unmarkedStops(page: Page, seen = new Set<number>()): Promise<string[]> {
  await page.keyboard.press("Tab");
  const stop = await page.evaluate(() =>
    document.activeElement === document.body
      ? -1
      : [...document.querySelectorAll("*")].indexOf(document.activeElement ?? document.body),
  );
  if (stop === -1 || seen.has(stop) || seen.size > 150) {
    return [];
  }
  seen.add(stop);
  const missing = await focusShows(page);
  const rest = await unmarkedStops(page, seen);
  return missing === "" ? rest : [missing, ...rest];
}

for (const site of ["/", "/survey", "/summit-night"]) {
  for (const scheme of ["light", "dark"] as const) {
    it(`${site} shows where the focus is on every stop in ${scheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(site);
      await waitForHydration(page);
      const seen = new Set<number>();
      expect(await unmarkedStops(page, seen)).toEqual([]);
      expect(seen.size).toBeGreaterThan(20);
    });
  }
}
