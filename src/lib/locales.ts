import { baseLocale, type Locale, locales } from "#/paraglide/runtime.js";

/** The name of each language in itself, for the language switch. */
export const nativeNames: Readonly<Record<Locale, string>> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  it: "Italiano",
  es: "Español",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
  tr: "Türkçe",
  ru: "Русский",
  uk: "Українська",
  ar: "العربية",
  hi: "हिन्दी",
  id: "Bahasa Indonesia",
  vi: "Tiếng Việt",
  th: "ไทย",
  ja: "日本語",
  ko: "한국어",
  // biome-ignore lint/security/noSecrets: a language name, which the entropy check mistakes for a key
  zh: "简体中文",
  // biome-ignore lint/security/noSecrets: a language name, which the entropy check mistakes for a key
  "zh-Hant": "繁體中文",
};

/** Open Graph locale (`og:locale`): language plus region. */
export const ogLocales: Readonly<Record<Locale, string>> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  es: "es_ES",
  pt: "pt_BR",
  nl: "nl_NL",
  pl: "pl_PL",
  tr: "tr_TR",
  ru: "ru_RU",
  uk: "uk_UA",
  ar: "ar_AR",
  hi: "hi_IN",
  id: "id_ID",
  vi: "vi_VN",
  th: "th_TH",
  ja: "ja_JP",
  ko: "ko_KR",
  zh: "zh_CN",
  "zh-Hant": "zh_TW",
};

/** Writing direction of a language. Arabic is the only one written right to left. */
export function textDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** The short label on the language button: the code, the two Chinese scripts by their own name. */
export function shortLabel(locale: Locale): string {
  if (locale === "zh") {
    return "简";
  }
  if (locale === "zh-Hant") {
    return "繁";
  }
  return locale;
}

/**
 * Scripts the Latin font (Inter: Latin, Cyrillic, Vietnamese) does not cover. Each has its own
 * stylesheet in `src/styles/script-fonts/`, linked only on pages in that language.
 */
export const scriptFonts: Readonly<Partial<Record<Locale, string>>> = {
  ar: "arabic",
  hi: "devanagari",
  th: "thai",
  ja: "japanese",
  ko: "korean",
  zh: "chinese-simplified",
  "zh-Hant": "chinese-traditional",
};

/** The locale whose URL prefix is the first segment of `path`, if any. English has none. */
export function prefixLocale(path: string): Locale | undefined {
  const first = path.split("/")[1] ?? "";
  return locales.find((locale) => locale !== baseLocale && locale === first);
}

/** Whether `value` is one of the site's locales. */
export function isSiteLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

/** Region subtags and scripts that mean Traditional Chinese. */
const traditionalChinese: ReadonlySet<string> = new Set(["hant", "tw", "hk", "mo"]);

/** The site locale for one language tag: `de-AT` is German, `zh-TW` Traditional Chinese. */
export function localeOfRange(range: string): Locale | undefined {
  const lower = range.toLowerCase();
  const exact = locales.find((locale) => locale.toLowerCase() === lower);
  if (exact !== undefined) {
    return exact;
  }
  const [primary = "", ...rest] = lower.split("-");
  if (primary === "zh") {
    return rest.some((part) => traditionalChinese.has(part)) ? "zh-Hant" : "zh";
  }
  return locales.find((locale) => locale === primary);
}

/**
 * The site language a browser prefers, from `navigator.languages` (most preferred first): the
 * first one the site has. Undefined when the site has none of them.
 */
export function preferredLocale(languages: readonly string[]): Locale | undefined {
  for (const language of languages) {
    const locale = localeOfRange(language);
    if (locale !== undefined) {
      return locale;
    }
  }
  return undefined;
}
