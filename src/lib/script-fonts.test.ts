import { describe, expect, it } from "vitest";
import { scriptFontStylesheet } from "./script-fonts.ts";

describe("scriptFontStylesheet", () => {
  it("links no extra font on Latin, Cyrillic and Vietnamese pages", () => {
    for (const locale of ["en", "de", "ru", "uk", "vi", "tr"] as const) {
      expect(scriptFontStylesheet(locale)).toBeUndefined();
    }
  });

  it("links the stylesheet of the page's own script", () => {
    expect(scriptFontStylesheet("ar")).toMatch(/arabic\.css/u);
    expect(scriptFontStylesheet("zh-Hant")).toMatch(/chinese-traditional\.css/u);
    expect(scriptFontStylesheet("ja")).toMatch(/japanese\.css/u);
  });
});
