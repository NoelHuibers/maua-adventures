import type { Locale } from "#/paraglide/runtime.js";
import { localeCookie, localeCookieMaxAgeSeconds } from "./locale-routing.ts";

/**
 * Keeps the language a visitor picked in the language cookie for a year, so their next visit
 * from outside the site opens in it. Browsers without the Cookie Store API, or with cookies
 * blocked, simply do not remember it.
 */
export async function rememberLocale(locale: Locale): Promise<void> {
  if (!("cookieStore" in globalThis)) {
    return;
  }
  try {
    await globalThis.cookieStore.set({
      name: localeCookie,
      value: locale,
      path: "/",
      expires: Date.now() + localeCookieMaxAgeSeconds * 1000,
      sameSite: "lax",
    });
  } catch {
    // Blocked cookies only mean the choice is not remembered; the link still works.
  }
}
