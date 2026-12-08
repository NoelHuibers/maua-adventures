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

/**
 * Runs `task` once the page has loaded and the browser is idle, so nothing it loads competes
 * with the page's largest image or text. Returns a function that cancels it.
 */
export function afterLoadWhenIdle(task: () => void): () => void {
  let cancelIdle = (): void => undefined;
  const whenIdle = () => {
    if ("requestIdleCallback" in globalThis) {
      const handle = globalThis.requestIdleCallback(task, { timeout: 5000 });
      cancelIdle = () => globalThis.cancelIdleCallback(handle);
    } else {
      const handle = globalThis.setTimeout(task, 1500);
      cancelIdle = () => globalThis.clearTimeout(handle);
    }
  };
  if (document.readyState === "complete") {
    whenIdle();
  } else {
    globalThis.addEventListener("load", whenIdle, { once: true });
  }
  return () => {
    globalThis.removeEventListener("load", whenIdle);
    cancelIdle();
  };
}
