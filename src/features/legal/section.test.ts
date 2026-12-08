import { describe, expect, it } from "vitest";
import { datenschutz } from "./datenschutz.ts";
import { impressum } from "./impressum.ts";
import { textParts } from "./section.ts";

describe("textParts", () => {
  it("cuts email addresses out of the text, without the full stop after them", () => {
    expect(textParts("Write to maua@huibers.io.")).toEqual([
      { kind: "text", value: "Write to " },
      { kind: "email", value: "maua@huibers.io" },
      { kind: "text", value: "." },
    ]);
  });

  it("leaves text without an address whole", () => {
    expect(textParts("Art. 6(1)(f) GDPR")).toEqual([{ kind: "text", value: "Art. 6(1)(f) GDPR" }]);
  });
});

describe.each([
  ["Impressum", impressum],
  ["Datenschutz", datenschutz],
])("%s", (_, text) => {
  it("has the same sections in German and English", () => {
    expect(text.de.map(({ blocks }) => blocks.length)).toEqual(
      text.en.map(({ blocks }) => blocks.length),
    );
  });

  it("names no Hashi-only service or address", () => {
    const all = JSON.stringify(text);
    for (const leftover of ["hashi", "Fly.io", "Turso", "/kontakt", "GitHub", "Konto"]) {
      expect(all).not.toContain(leftover);
    }
  });
});
