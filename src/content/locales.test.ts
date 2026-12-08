import { describe, expect, it } from "vitest";
import { locales } from "#/paraglide/runtime.js";

/** Every content file, parsed, by its path from here (`./locales/de/faq.json`). */
const contents = import.meta.glob<unknown>("./locales/*/**/*.json", {
  eager: true,
  import: "default",
});

/** The files of a locale, as paths inside its folder (`kilimanjaro/lemosho-8-days.json`). */
function files(locale: string): string[] {
  const prefix = `./locales/${locale}/`;
  return Object.keys(contents)
    .filter((path) => path.startsWith(prefix))
    .map((path) => path.slice(prefix.length))
    .toSorted();
}

const read = (locale: string, file: string): unknown => contents[`./locales/${locale}/${file}`];

function stringProblems(en: string, other: unknown, path: string): string[] {
  if (typeof other !== "string") {
    return [`${path}: missing`];
  }
  if (en !== "" && other.trim() === "") {
    return [`${path}: empty`];
  }
  return en.startsWith("https://") && other !== en ? [`${path}: URL changed`] : [];
}

function objectProblems(en: object, other: unknown, path: string): string[] {
  if (other === null || typeof other !== "object") {
    return [`${path}: missing`];
  }
  const enKeys = Object.keys(en);
  const extra = Object.keys(other).filter((key) => !enKeys.includes(key));
  return [
    ...extra.map((key) => `${path}.${key}: not in English`),
    ...Object.entries(en).flatMap(([key, value]) =>
      shapeProblems(value, (other as Record<string, unknown>)[key], `${path}.${key}`),
    ),
  ];
}

/**
 * Where a translated value differs in shape from the English one: a missing or extra key, a
 * list of another length, an empty string where English has text, or a changed number,
 * boolean or URL (facts are not translated).
 */
function shapeProblems(en: unknown, other: unknown, path = ""): string[] {
  if (typeof en === "string") {
    return stringProblems(en, other, path);
  }
  if (Array.isArray(en)) {
    return Array.isArray(other) && other.length === en.length
      ? en.flatMap((item, index) => shapeProblems(item, other[index], `${path}[${index}]`))
      : [`${path}: needs ${en.length} items`];
  }
  if (en !== null && typeof en === "object") {
    return objectProblems(en, other, path);
  }
  return Object.is(en, other) ? [] : [`${path}: must stay ${String(en)}`];
}

const english = files("en");
const others = locales.filter((locale) => locale !== "en");

describe("localised content files", () => {
  it("has the English source", () => {
    expect(english.length).toBeGreaterThan(30);
  });

  it.each(others)("%s: every translated file has every key of the English one", (locale) => {
    const problems = files(locale).flatMap((file) => {
      if (!english.includes(file)) {
        return [`${file}: no English file`];
      }
      return shapeProblems(read("en", file), read(locale, file)).map((p) => `${file}${p}`);
    });
    expect(problems).toEqual([]);
  });

  it("reports which files each locale still shows in English", async ({ annotate }) => {
    const missing = Object.fromEntries(
      others.map((locale) => [
        locale,
        english.filter((file) => !files(locale).includes(file)).length,
      ]),
    );
    // Not a failure: a missing file falls back to English. The count shows what is left to translate.
    await annotate(
      `Content files still in English (of ${english.length}): ${JSON.stringify(missing)}`,
    );
    expect(Object.keys(missing)).toHaveLength(others.length);
  });
});
