import { describe, expect, it } from "vitest";
import { prerenderedFile, vercelOverrides } from "./static-pages.ts";

describe("prerenderedFile", () => {
  it("writes the home page as index.html", () => {
    expect(prerenderedFile("/")).toBe("index.html");
  });

  it("writes other pages as a .html file named after the path", () => {
    expect(prerenderedFile("/de")).toBe("de.html");
    expect(prerenderedFile("/zh-Hant/impressum")).toBe("zh-Hant/impressum.html");
  });
});

describe("vercelOverrides", () => {
  it("serves each page file at its clean path", () => {
    expect(vercelOverrides(["/", "/de", "/de/impressum"])).toEqual({
      "de.html": { path: "de" },
      "de/impressum.html": { path: "de/impressum" },
    });
  });
});
