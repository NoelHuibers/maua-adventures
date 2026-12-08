import { describe, expect, it } from "vitest";
import { clientMessageModule } from "./client-messages.ts";

const catalogPath = "/repo/src/lib/message-catalog.ts";
const keys = ["skip_to_content", "price_from"];

/** Every UI message file, parsed, by its path from here (`../../messages/de.json`). */
const files = import.meta.glob<Record<string, string>>("../../messages/*.json", {
  eager: true,
  import: "default",
});

/** The placeholders a text names, sorted: `["price"]` for "from {price}". */
function placeholders(text: string): string[] {
  return [...text.matchAll(/\{(?<name>[^{}]*)\}/gu)].map((match) => match[1] ?? "").toSorted();
}

describe("clientMessageModule", () => {
  it("exports one catalog lookup for a message module", () => {
    const code = clientMessageModule("price_from", keys, catalogPath);
    expect(code).toContain(`import { clientMessage } from "${catalogPath}";`);
    expect(code).toContain(
      'export const price_from = /* @__PURE__ */ clientMessage("price_from");',
    );
    expect(code).not.toContain("skip_to_content");
  });

  it("exports every message from the index module", () => {
    const code = clientMessageModule("_index", keys, catalogPath);
    expect(code).toContain("export const skip_to_content =");
    expect(code).toContain("export const price_from =");
  });

  it("refuses a module that is not a message", () => {
    expect(() => clientMessageModule("about_team", keys, catalogPath)).toThrow(/not a message/u);
    expect(() => clientMessageModule("_index", ["2fa-code"], catalogPath)).toThrow(/JavaScript/u);
  });
});

describe("messages", () => {
  const english = files["../../messages/en.json"] ?? {};

  it("hold only text and {name} placeholders, which the browser's catalog fills", () => {
    for (const [file, messages] of Object.entries(files)) {
      for (const [key, text] of Object.entries(messages)) {
        const rest = text.replaceAll(/\{\w+\}/gu, "");
        expect(rest, `${file} ${key}`).not.toMatch(/[{}]/u);
      }
    }
  });

  it("name the same placeholders in every language", () => {
    for (const [file, messages] of Object.entries(files)) {
      for (const [key, text] of Object.entries(messages)) {
        expect(placeholders(text), `${file} ${key}`).toEqual(placeholders(english[key] ?? ""));
      }
    }
  });
});
