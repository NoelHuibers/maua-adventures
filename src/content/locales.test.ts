import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { locales } from "#/paraglide/runtime.js";

const dir = new URL("./locales/", import.meta.url);

function files(locale: string): string[] {
  try {
    return readdirSync(new URL(`${locale}/`, dir), { recursive: true, encoding: "utf8" })
      .filter((file) => file.endsWith(".json"))
      .toSorted();
  } catch {
    return [];
  }
}

const read = (locale: string, file: string): unknown =>
  JSON.parse(readFileSync(new URL(`${locale}/${file}`, dir), "utf8"));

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

  it("reports which files each locale still shows in English", () => {
    const missing = Object.fromEntries(
      others.map((locale) => [
        locale,
        english.filter((file) => !files(locale).includes(file)).length,
      ]),
    );
    // Not a failure: a missing file falls back to English. The count shows what is left to translate.
    // biome-ignore lint/suspicious/noConsole: this report is the point of the test
    console.info(`Content files still in English (of ${english.length}):`, missing);
    expect(Object.keys(missing)).toHaveLength(others.length);
  });
});
