import { describe, expect, it } from "vitest";
import { locales } from "#/paraglide/runtime.js";
import {
  isSiteLocale,
  localeOfRange,
  nativeNames,
  ogLocales,
  preferredLocale,
  prefixLocale,
  scriptFonts,
  shortLabel,
  textDirection,
} from "./locales.ts";

describe("locale tables", () => {
  it("give every locale a native name and an Open Graph locale", () => {
    for (const locale of locales) {
      expect(nativeNames[locale]).not.toBe("");
      expect(ogLocales[locale]).toMatch(/^[a-z]{2}_[A-Z]{2}$/u);
    }
  });

  it("have exactly the 20 locales in Hashi's order", () => {
    expect(locales).toEqual([
      "en",
      "de",
      "fr",
      "it",
      "es",
      "pt",
      "nl",
      "pl",
      "tr",
      "ru",
      "uk",
      "ar",
      "hi",
      "id",
      "vi",
      "th",
      "ja",
      "ko",
      "zh",
      "zh-Hant",
    ]);
  });
});

describe("textDirection", () => {
  it("is right to left for Arabic only", () => {
    expect(locales.filter((locale) => textDirection(locale) === "rtl")).toEqual(["ar"]);
  });
});

describe("shortLabel", () => {
  it("is the code, and the script's own name for the two Chinese", () => {
    expect(shortLabel("de")).toBe("de");
    expect(shortLabel("zh")).toBe("简");
    expect(shortLabel("zh-Hant")).toBe("繁");
  });
});

describe("scriptFonts", () => {
  it("gives the scripts Inter lacks their own font and the Latin and Cyrillic ones none", () => {
    expect(Object.keys(scriptFonts).toSorted()).toEqual(
      ["ar", "hi", "ja", "ko", "th", "zh", "zh-Hant"].toSorted(),
    );
    expect(scriptFonts.vi).toBeUndefined();
    expect(scriptFonts.ru).toBeUndefined();
  });
});

describe("prefixLocale", () => {
  it("reads the language prefix of a path", () => {
    expect(prefixLocale("/de/impressum")).toBe("de");
    expect(prefixLocale("/zh-Hant")).toBe("zh-Hant");
  });

  it("finds none for English and for paths that only start like a code", () => {
    expect(prefixLocale("/")).toBeUndefined();
    expect(prefixLocale("/en/impressum")).toBeUndefined();
    expect(prefixLocale("/deals")).toBeUndefined();
  });
});

describe("isSiteLocale", () => {
  it("accepts site locales only", () => {
    expect(isSiteLocale("zh-Hant")).toBe(true);
    expect(isSiteLocale("sw")).toBe(false);
    expect(isSiteLocale(undefined)).toBe(false);
  });
});

describe("localeOfRange", () => {
  it("maps a language tag to a site locale", () => {
    expect(localeOfRange("de-AT")).toBe("de");
    expect(localeOfRange("pt-PT")).toBe("pt");
    expect(localeOfRange("EN-gb")).toBe("en");
    expect(localeOfRange("zh-Hant")).toBe("zh-Hant");
    expect(localeOfRange("zh-TW")).toBe("zh-Hant");
    expect(localeOfRange("zh-HK")).toBe("zh-Hant");
    expect(localeOfRange("zh-CN")).toBe("zh");
    expect(localeOfRange("zh")).toBe("zh");
  });

  it("finds nothing for languages the site does not have", () => {
    expect(localeOfRange("sw")).toBeUndefined();
    expect(localeOfRange("*")).toBeUndefined();
  });
});

describe("preferredLocale", () => {
  it("takes the first language the site has", () => {
    expect(preferredLocale(["sw-TZ", "de-DE", "en"])).toBe("de");
    expect(preferredLocale(["en-GB", "de"])).toBe("en");
  });

  it("finds nothing when the site has none of them", () => {
    expect(preferredLocale(["sw", "am"])).toBeUndefined();
    expect(preferredLocale([])).toBeUndefined();
  });
});
