import { describe, expect, it } from "vitest";
import { scriptFontFile, scriptFontStylesheet } from "./script-fonts.ts";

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

describe("scriptFontFile", () => {
  it("names the file with the script's own letters", () => {
    expect(scriptFontFile("ar")).toMatch(/noto-sans-arabic-arabic-wght-normal/u);
    expect(scriptFontFile("hi")).toMatch(/noto-sans-devanagari-devanagari-wght-normal/u);
    expect(scriptFontFile("th")).toMatch(/noto-sans-thai-thai-wght-normal/u);
  });

  it("names none for Latin pages and the sliced CJK fonts", () => {
    for (const locale of ["en", "de", "ja", "ko", "zh", "zh-Hant"] as const) {
      expect(scriptFontFile(locale)).toBeUndefined();
    }
  });
});
