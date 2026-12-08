import { expect, test as it, type Page } from "@playwright/test";
import { expectNoA11yViolations } from "./helpers.ts";

/** The note waits for the load event and an idle moment, so give it a little longer. */
const appears = { timeout: 10_000 };

/** Resolves once the page has loaded and been idle, which is when the note decides to show. */
async function settled(page: Page): Promise<void> {
  await page.waitForLoadState("load");
  await page.evaluate(
    () => new Promise((resolve) => requestIdleCallback(() => setTimeout(resolve, 200))),
  );
}

/** Notes in session storage when the suggestion is added to the page. */
async function watchForNote(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      if (document.querySelector("aside[lang]") !== null) {
        sessionStorage.setItem("noteAt", String(performance.now()));
        observer.disconnect();
      }
    });
    observer.observe(document, { childList: true, subtree: true });
  });
}

/** The layout shift score of everything that moved once the note was there. */
function shiftAfterNote(page: Page): Promise<number> {
  return page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        const noteAt = Number(sessionStorage.getItem("noteAt"));
        const sum = (entries: PerformanceEntryList) =>
          entries
            .filter((entry) => entry.startTime >= noteAt)
            .reduce((total, entry) => total + ("value" in entry ? Number(entry.value) : 0), 0);
        // Buffered entries arrive in one callback; a page without shifts never calls back.
        new PerformanceObserver((list) => resolve(sum(list.getEntries()))).observe({
          type: "layout-shift",
          buffered: true,
        });
        requestIdleCallback(() => resolve(0));
      }),
  );
}

it.describe("a German browser on an English page", () => {
  it.use({ locale: "de-DE" });

  it("is offered the German page in German, without moving the page", async ({ page }) => {
    await watchForNote(page);
    await page.goto("/kilimanjaro");
    const note = page.getByRole("complementary", {
      name: /^Diese Seite gibt es auch auf Deutsch\./u,
    });
    await expect(note).toBeVisible(appears);
    await expect(note).toHaveAttribute("lang", "de");
    await expect(note.getByRole("link", { name: "Auf Deutsch wechseln" })).toHaveAttribute(
      "href",
      "/de/kilimanjaro",
    );
    await settled(page);
    expect(await shiftAfterNote(page)).toBe(0);
    await expectNoA11yViolations(page);
  });

  it("follows the link and remembers German", async ({ page, context }) => {
    await page.goto("/kilimanjaro");
    await page.getByRole("link", { name: "Auf Deutsch wechseln" }).click(appears);
    await expect(page).toHaveURL(/\/de\/kilimanjaro$/u);
    const cookie = (await context.cookies()).find((c) => c.name === "maua-locale");
    expect(cookie?.value).toBe("de");
    await expectNoA11yViolations(page);
  });

  it("closes for good and keeps English", async ({ page, context }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Schließen" }).click(appears);
    await expect(page.getByRole("button", { name: "Schließen" })).toHaveCount(0);
    const cookie = (await context.cookies()).find((c) => c.name === "maua-locale");
    expect(cookie?.value).toBe("en");

    await page.goto("/safaris");
    await settled(page);
    await expect(page.getByRole("button", { name: "Schließen" })).toHaveCount(0);
    await expectNoA11yViolations(page);
  });
});

it("an English browser on an English page sees no note", async ({ page }) => {
  await page.goto("/");
  await settled(page);
  await expect(page.locator("aside[lang]")).toHaveCount(0);
  await expectNoA11yViolations(page);
});
