import { createIsomorphicFn, createServerOnlyFn } from "@tanstack/react-start";
import { baseLocale, getLocale, type Locale } from "#/paraglide/runtime.js";

/**
 * The words of one language by message key, as in `messages/<locale>.json`: plain text with
 * `{name}` placeholders.
 */
export type Catalog = Readonly<Record<string, string>>;

/**
 * In the browser the messages (`m.key()`) read their words from a catalog of the page's language
 * only (see `src/build/client-messages.ts`) instead of shipping every message in all 20
 * languages. The server writes that catalog into the page, in a script that stores it here.
 */
const globalName = "mauaMessages";

const placeholder = /\{(?<name>\w+)\}/gu;

/** A message's text with its placeholders filled in, as Paraglide fills them. */
export function formatMessage(template: string, inputs: Readonly<Record<string, unknown>>): string {
  return template.replace(placeholder, (_, name: string) => String(inputs[name]));
}

/** A language's messages over the English ones, so a message it lacks reads in English. */
export function withFallback(base: Catalog | undefined, own: Catalog | undefined): Catalog {
  const { $schema: _baseSchema, ...english } = base ?? {};
  const { $schema: _ownSchema, ...translated } = own ?? {};
  return { ...english, ...translated };
}

const fileOf = (locale: Locale) => `../../messages/${locale}.json`;

const serverFiles = createServerOnlyFn(() =>
  import.meta.glob<Catalog>("../../messages/*.json", { eager: true, import: "default" }),
);

/**
 * The script that hands the page language's catalog to the browser before the app starts. The
 * JSON escapes `<`, so no text can close the script element.
 */
export const catalogScript = createIsomorphicFn()
  .server((locale: Locale) => {
    const files = serverFiles();
    const catalog = withFallback(files[fileOf(baseLocale)], files[fileOf(locale)]);
    const json = JSON.stringify({ [locale]: catalog }).replaceAll("<", String.raw`\u003c`);
    return `self.${globalName}=${json}`;
  })
  .client((_locale: Locale) => "");

function isCatalog(value: unknown): value is Catalog {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every((text) => typeof text === "string")
  );
}

const catalogs = new Map<Locale, Catalog>();

function catalogOf(locale: Locale): Catalog | undefined {
  if (!catalogs.has(locale)) {
    const handed: unknown = Reflect.get(globalThis, globalName);
    const own: unknown =
      typeof handed === "object" && handed !== null ? Reflect.get(handed, locale) : undefined;
    if (isCatalog(own)) {
      catalogs.set(locale, own);
    }
  }
  return catalogs.get(locale);
}

/** A message's text in the browser, in the page's language or one loaded with `loadMessages`. */
export function messageText(
  key: string,
  locale: Locale,
  inputs: Readonly<Record<string, unknown>>,
): string {
  const template = catalogOf(locale)?.[key];
  if (template === undefined) {
    throw new Error(`Message ${key} has no ${locale} text in the browser; load it first.`);
  }
  return formatMessage(template, inputs);
}

/** The browser's message function for `key`, with Paraglide's signature. */
export function clientMessage(key: string) {
  return (
    inputs: Readonly<Record<string, unknown>> = {},
    options: { readonly locale?: Locale } = {},
  ): string => messageText(key, options.locale ?? getLocale(), inputs);
}

const lazyFiles = import.meta.glob<Catalog>("../../messages/*.json", { import: "default" });

/** Loads another language's catalog in the browser, for a note shown in that language. */
export async function loadMessages(locale: Locale): Promise<void> {
  if (catalogOf(locale) !== undefined) {
    return;
  }
  const [base, own] = await Promise.all([
    lazyFiles[fileOf(baseLocale)]?.(),
    lazyFiles[fileOf(locale)]?.(),
  ]);
  catalogs.set(locale, withFallback(base, own));
}
