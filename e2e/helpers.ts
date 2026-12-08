import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/** Fails with the list of WCAG 2.1 A/AA violations axe finds on the page. */
export async function expectNoA11yViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    // The TanStack devtools button only exists in development builds.
    .exclude("[data-testid='tanstack_devtools']")
    .analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
}

/** Waits until React has hydrated, so clicks hit handlers instead of native defaults. */
export async function waitForHydration(page: Page): Promise<void> {
  await page.waitForFunction(() =>
    [...document.querySelectorAll("a,button")].some((element) =>
      Object.keys(element).some((key) => key.startsWith("__react")),
    ),
  );
}

/** How many pixels the page is wider than the viewport; above zero means a horizontal scrollbar. */
export function horizontalOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}
