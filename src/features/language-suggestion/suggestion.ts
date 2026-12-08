import { pickedLocale } from "#/lib/locale-routing.ts";
import { preferredLocale } from "#/lib/locales.ts";
import type { Locale } from "#/paraglide/runtime.js";

type Visit = {
  /** The language of the page. */
  readonly current: Locale;
  /** `navigator.languages`, most preferred first. */
  readonly languages: readonly string[];
  /** `document.cookie`. */
  readonly cookie: string;
};

/**
 * The language to suggest to a visitor: the first of their browser's languages the site has,
 * when it is not the page's and the visitor has not picked a language yet (with the switch, or
 * by dismissing an earlier suggestion; both set the language cookie).
 */
export function suggestedLocale({ current, languages, cookie }: Visit): Locale | undefined {
  if (pickedLocale(cookie) !== undefined) {
    return undefined;
  }
  const preferred = preferredLocale(languages);
  return preferred === current ? undefined : preferred;
}
