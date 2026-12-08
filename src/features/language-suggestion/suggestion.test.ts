import { describe, expect, it, vi } from "vitest";
import { afterLoadWhenIdle, suggestedLocale } from "./suggestion.ts";

describe("suggestedLocale", () => {
  it("suggests the browser's language when the page is in another one", () => {
    expect(suggestedLocale({ current: "en", languages: ["de-DE", "en"], cookie: "" })).toBe("de");
    expect(suggestedLocale({ current: "de", languages: ["en-US"], cookie: "" })).toBe("en");
    expect(suggestedLocale({ current: "en", languages: ["zh-TW"], cookie: "a=1" })).toBe("zh-Hant");
  });

  it("suggests nothing when the page is already in the browser's first site language", () => {
    expect(suggestedLocale({ current: "de", languages: ["sw", "de-AT", "en"], cookie: "" })).toBe(
      undefined,
    );
  });

  it("suggests nothing when the browser has no language of the site", () => {
    expect(suggestedLocale({ current: "en", languages: ["sw", "am"], cookie: "" })).toBe(undefined);
  });

  it("suggests nothing once the visitor has picked a language", () => {
    expect(
      suggestedLocale({ current: "en", languages: ["de"], cookie: "x=1; maua-locale=en" }),
    ).toBe(undefined);
  });
});

describe("afterLoadWhenIdle", () => {
  function idleAfter(ms: number): void {
    vi.stubGlobal("requestIdleCallback", (callback: () => void) => setTimeout(callback, ms));
    vi.stubGlobal("cancelIdleCallback", (handle: number) => clearTimeout(handle));
  }

  it("waits for the load event, then for an idle moment", () => {
    vi.useFakeTimers();
    idleAfter(300);
    vi.spyOn(document, "readyState", "get").mockReturnValue("loading");
    const task = vi.fn();
    afterLoadWhenIdle(task);
    vi.advanceTimersByTime(5000);
    expect(task).not.toHaveBeenCalled();
    globalThis.dispatchEvent(new Event("load"));
    expect(task).not.toHaveBeenCalled();
    vi.advanceTimersByTime(300);
    expect(task).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });

  it("can be cancelled before it runs", () => {
    vi.useFakeTimers();
    idleAfter(300);
    vi.spyOn(document, "readyState", "get").mockReturnValue("complete");
    const task = vi.fn();
    const cancel = afterLoadWhenIdle(task);
    cancel();
    vi.advanceTimersByTime(5000);
    expect(task).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
