import { expect, test as it } from "@playwright/test";
import { expectNoA11yViolations, inSequence, waitForHydration } from "./helpers.ts";

it.describe("with reduced motion", () => {
  it.use({ reducedMotion: "reduce" });

  for (const site of ["/", "/survey", "/summit-night"]) {
    it(`${site} shows everything and scrolls like any page`, async ({ page }) => {
      await page.goto(site);
      await waitForHydration(page);
      const mountain = page.locator(".mtn-section");
      await expect(mountain).toHaveAttribute("data-mode", "still");
      await expect(mountain.locator("canvas")).toHaveCount(0);
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      const viewport = page.viewportSize()?.height ?? 740;
      const hidden = new Set<string>();
      const stops = Array.from({ length: Math.ceil(height / (viewport * 0.8)) }, (_, index) =>
        Math.round(index * viewport * 0.8),
      );
      await inSequence(stops, async (y) => {
        // The page goes where it is asked to: nothing pins or takes over the scroll.
        const [at, end] = await page.evaluate((top) => {
          scrollTo(0, top);
          return [scrollY, document.documentElement.scrollHeight - innerHeight];
        }, y);
        expect(Math.abs((at ?? 0) - Math.min(y, end ?? 0))).toBeLessThanOrEqual(1);
        const invisible = await page.evaluate(() =>
          [...document.querySelectorAll("main *")]
            .filter((element) => {
              const box = element.getBoundingClientRect();
              const style = getComputedStyle(element);
              const onScreen = box.width > 0 && box.bottom > 0 && box.top < innerHeight;
              const unseen = style.opacity === "0" || style.visibility === "hidden";
              return onScreen && unseen && (element.textContent ?? "").trim() !== "";
            })
            .map((element) => `${element.tagName} "${element.textContent?.trim().slice(0, 30)}"`),
        );
        for (const element of invisible) {
          hidden.add(element);
        }
      });
      expect([...hidden]).toEqual([]);
    });
  }

  it("the mountain keeps its still even where the 3D scene could run", async ({ page }) => {
    // `gl=software` lets headless Chromium run the scene (mountain.spec.ts); reduced motion wins.
    await page.goto("/lab/mountain?gl=software");
    await waitForHydration(page);
    const mountain = page.locator(".mtn-section");
    await mountain.scrollIntoViewIfNeeded();
    await expect(mountain.locator('[data-stage="still"]')).toBeVisible();
    await expect(mountain).toHaveAttribute("data-mode", "still");
    await expect(mountain.locator("canvas")).toHaveCount(0);
    await expectNoA11yViolations(page);
  });
});

it.describe("with forced colours", () => {
  it.use({ forcedColors: "active" });

  it("a picked route and the focus stay visible", async ({ page }) => {
    await page.goto("/kilimanjaro");
    await waitForHydration(page);
    const routes = page.getByRole("group", { name: "Routes up Kilimanjaro" });
    const lemosho = routes.getByRole("button", { name: "Lemosho" });
    const machame = routes.getByRole("button", { name: "Machame" });
    await lemosho.click();
    const background = (button: typeof lemosho) =>
      button.evaluate((element) => getComputedStyle(element).backgroundColor);
    expect(await background(lemosho)).not.toBe(await background(machame));

    await page.goto("/safaris");
    await waitForHydration(page);
    const card = page.locator("main article a").first();
    await card.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(card).toBeFocused();
    expect(await card.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe(
      "none",
    );
  });
});
