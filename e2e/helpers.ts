import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/** The WCAG 2.2 A and AA rules axe knows. */
const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** The WCAG 2.2 A/AA violations axe finds on the page, one line per rule. */
export async function a11yViolations(page: Page): Promise<string[]> {
  const results = await new AxeBuilder({ page })
    .withTags(wcagTags)
    // The TanStack devtools button only exists in development builds.
    .exclude("[data-testid='tanstack_devtools']")
    .analyze();
  return results.violations.map(
    (v) => `${v.id}: ${v.help} (${v.nodes.map((node) => node.target.join(" ")).join(", ")})`,
  );
}

/** Fails with the list of WCAG 2.2 A/AA violations axe finds on the page. */
export async function expectNoA11yViolations(page: Page): Promise<void> {
  expect(await a11yViolations(page)).toEqual([]);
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

/**
 * Controls smaller than 24 × 24 CSS px (WCAG 2.2, 2.5.8). Links inside running text are exempt,
 * and so is a link stretched over its card by an `::after`, whose target is the whole card.
 */
export function undersizedTargets(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const exempt = (control: Element) => {
      const style = getComputedStyle(control);
      const inText =
        control instanceof HTMLAnchorElement &&
        style.display === "inline" &&
        (control.parentElement?.textContent ?? "").trim().length >
          (control.textContent ?? "").trim().length;
      const stretched = getComputedStyle(control, "::after").position === "absolute";
      return inText || stretched || control.closest("[aria-hidden='true'],[inert]") !== null;
    };
    const controls = document.querySelectorAll(
      "a[href], button, input, select, textarea, [role=button], [role=switch], [tabindex='0']",
    );
    return [...controls].flatMap((control) => {
      const { width, height } = control.getBoundingClientRect();
      // Hidden, or visually hidden until focused like the skip link.
      const shown = width > 1 && height > 1;
      if (!shown || (width >= 24 && height >= 24) || exempt(control)) {
        return [];
      }
      const name = control.getAttribute("aria-label") ?? control.textContent ?? "";
      return [`${control.tagName} "${name.trim()}" ${Math.round(width)}×${Math.round(height)}`];
    });
  });
}

/**
 * Content that sticks out past the sides of the screen, which the page clips instead of
 * scrolling (`overflow-x: clip` on the body). Rows that scroll sideways on purpose are fine.
 */
export function clippedContent(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const scrollsAside = (element: Element) => {
      for (let box = element.parentElement; box !== null; box = box.parentElement) {
        const overflow = getComputedStyle(box).overflowX;
        if (box !== document.body && (overflow === "auto" || overflow === "scroll")) {
          return true;
        }
      }
      return false;
    };
    const leaves = [...document.querySelectorAll("body *")].filter(
      (element) => element.children.length === 0 || element instanceof SVGSVGElement,
    );
    return leaves.flatMap((element) => {
      const box = element.getBoundingClientRect();
      const outside = box.width > 1 && (box.right > width + 1 || box.left < -1);
      if (!outside || getComputedStyle(element).visibility === "hidden" || scrollsAside(element)) {
        return [];
      }
      return [`${element.tagName} "${(element.textContent ?? "").trim().slice(0, 30)}"`];
    });
  });
}

/** Runs `step` on each item, one after the other, for checks that share one browser tab. */
export function inSequence<T>(
  items: readonly T[],
  step: (item: T) => Promise<void>,
): Promise<void> {
  return items.reduce<Promise<void>>(
    (previous, item) => previous.then(() => step(item)),
    Promise.resolve(),
  );
}
