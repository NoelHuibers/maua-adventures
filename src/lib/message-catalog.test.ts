import { afterEach, describe, expect, it, vi } from "vitest";
import { formatMessage, messageText, withFallback } from "./message-catalog.ts";

describe("formatMessage", () => {
  it("fills every placeholder by name", () => {
    expect(formatMessage("Days {from}–{to}", { from: 2, to: 4 })).toBe("Days 2–4");
    expect(formatMessage("Skip to content", {})).toBe("Skip to content");
  });
});

describe("withFallback", () => {
  it("keeps a language's words, fills its gaps in English and drops the schema", () => {
    const schema = ["$schema", "https://inlang.com/schema/inlang-message-format"];
    const english = Object.fromEntries([schema, ["close", "Close"], ["menu", "Menu"]]);
    const german = Object.fromEntries([schema, ["close", "Schließen"]]);
    expect(withFallback(english, german)).toEqual({ close: "Schließen", menu: "Menu" });
  });
});

describe("messageText", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads the catalog the page handed over", () => {
    vi.stubGlobal("mauaMessages", { de: { price_from: "ab {price}" } });
    expect(messageText("price_from", "de", { price: "$ 1" })).toBe("ab $ 1");
  });

  it("fails loudly for a language the page has not loaded", () => {
    expect(() => messageText("price_from", "ja", { price: "$ 1" })).toThrow(/load it first/u);
  });
});
