import { describe, expect, it } from "vitest";
import { suggestedLocale } from "./suggestion.ts";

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
