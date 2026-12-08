import { describe, expect, it } from "vitest";
import { cn } from "./utils.ts";

describe("cn", () => {
  it("lets a later utility override an earlier one of the same kind", () => {
    expect(cn("px-2 text-sm", "px-4")).toBe("text-sm px-4");
  });

  it("drops falsy values", () => {
    expect(cn("block", false, undefined, "font-bold")).toBe("block font-bold");
  });
});
