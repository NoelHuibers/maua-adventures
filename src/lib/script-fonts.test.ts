import { describe, expect, it } from "vitest";
import { scriptFontFiles, scriptFontStylesheet } from "./script-fonts.ts";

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

describe("scriptFontFiles", () => {
  it("names the files with the script's own letters and its Latin letters", () => {
    expect(scriptFontFiles("ar")).toEqual([
      expect.stringMatching(/noto-sans-arabic-arabic-wght-normal/u),
      expect.stringMatching(/noto-sans-arabic-latin-wght-normal/u),
    ]);
    expect(scriptFontFiles("hi")).toEqual([
      expect.stringMatching(/noto-sans-devanagari-devanagari-wght-normal/u),
      expect.stringMatching(/noto-sans-devanagari-latin-wght-normal/u),
    ]);
    expect(scriptFontFiles("th")).toEqual([
      expect.stringMatching(/noto-sans-thai-thai-wght-normal/u),
      expect.stringMatching(/noto-sans-thai-latin-wght-normal/u),
    ]);
  });

  it("names none for Latin pages and the sliced CJK fonts", () => {
    for (const locale of ["en", "de", "ja", "ko", "zh", "zh-Hant"] as const) {
      expect(scriptFontFiles(locale)).toEqual([]);
    }
  });
});
