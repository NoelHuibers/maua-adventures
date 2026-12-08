import { afterEach, describe, expect, it, vi } from "vitest";

/** A fresh copy of the module, since it reads the handed merges once. */
async function freshModule() {
  vi.resetModules();
  return await import("./class-merge.ts");
}

describe("mergeClasses", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("answers from the merges the page was handed", async () => {
    vi.stubGlobal("mauaClasses", { same: ["p-2 text-sm"], merged: { "p-2 p-4": "p-4" } });
    const { mergeClasses } = await freshModule();
    expect(mergeClasses("p-2 text-sm")).toBe("p-2 text-sm");
    expect(mergeClasses("p-2 p-4")).toBe("p-4");
  });

  it("merges a class list the page lacks and records it for the page", async () => {
    const { mergeClasses, recordMergesIn } = await freshModule();
    const page = new Map<string, string>();
    recordMergesIn(() => page);
    expect(mergeClasses("px-2 px-4 font-bold")).toBe("px-4 font-bold");
    expect(mergeClasses("flex gap-2")).toBe("flex gap-2");
    expect([...page]).toEqual([
      ["px-2 px-4 font-bold", "px-4 font-bold"],
      ["flex gap-2", "flex gap-2"],
    ]);
  });

  it("ignores a handed value of the wrong shape", async () => {
    vi.stubGlobal("mauaClasses", { same: "p-2", merged: {} });
    const { mergeClasses } = await freshModule();
    expect(mergeClasses("p-2 p-4")).toBe("p-4");
  });
});
