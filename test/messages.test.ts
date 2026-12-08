import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { locales } from "#/paraglide/runtime.js";

type Catalogue = Record<string, string>;

const directory = new URL("../messages/", import.meta.url);

function catalogue(locale: string): Catalogue {
  const { $schema: _schema, ...messages } = JSON.parse(
    readFileSync(new URL(`${locale}.json`, directory), "utf8"),
  );
  return messages;
}

function placeholders(message: string): string[] {
  return [...message.matchAll(/\{(?<name>\w+)\}/gu)]
    .map((match) => match.groups?.["name"] ?? "")
    .toSorted();
}

const english = catalogue("en");

describe("message catalogues", () => {
  it("exist for exactly the site's locales", () => {
    const files = readdirSync(directory).map((file) => file.replace(/\.json$/u, ""));
    expect(files.toSorted()).toEqual([...locales].toSorted());
  });

  it.each(locales.filter((locale) => locale !== "en"))(
    "%s has exactly the English keys",
    (locale) => {
      expect(Object.keys(catalogue(locale)).toSorted()).toEqual(Object.keys(english).toSorted());
    },
  );

  it.each(locales)("%s has no empty message and the English placeholders", (locale) => {
    const messages = catalogue(locale);
    for (const [key, value] of Object.entries(english)) {
      const translated = messages[key] ?? "";
      expect(translated.trim(), key).not.toBe("");
      expect(placeholders(translated), key).toEqual(placeholders(value));
    }
  });

  it.each(locales)("%s keeps the brand name as it is", (locale) => {
    expect(catalogue(locale)["site_name"]).toBe("Maua Adventures");
  });
});
