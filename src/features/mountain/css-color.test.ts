import { describe, expect, it } from "vitest";
import {
  formatOklch,
  linearToSrgb,
  mixOklch,
  oklchToLinear,
  parseCssColor,
  parseOklch,
  srgbToLinear,
} from "./css-color.ts";

function srgbBytes(text: string) {
  const color = parseCssColor(text);
  if (color === undefined) {
    throw new Error(`not a colour: ${text}`);
  }
  return [color.r, color.g, color.b].map((channel) => Math.round(linearToSrgb(channel) * 255));
}

describe("parseCssColor", () => {
  it("reads OKLCH as browsers serialise it", () => {
    expect(srgbBytes("oklch(1 0 0)")).toEqual([255, 255, 255]);
    expect(srgbBytes("oklch(0 0 0)")).toEqual([0, 0, 0]);
    // oklch(0.628 0.2577 29.23) is CSS red.
    expect(srgbBytes("oklch(0.628 0.2577 29.23)")).toEqual([255, 0, 0]);
    expect(srgbBytes("oklch(62.8% 0.2577 29.23deg)")).toEqual([255, 0, 0]);
  });

  it("keeps the alpha of a token", () => {
    expect(parseCssColor("oklch(0.56 0.22 27 / 0.32)")?.a).toBeCloseTo(0.32);
    expect(parseCssColor("oklch(0.56 0.22 27 / 40%)")?.a).toBeCloseTo(0.4);
    expect(parseCssColor("rgb(10 20 30 / 0.5)")?.a).toBe(0.5);
  });

  it("reads hex and rgb", () => {
    expect(srgbBytes("#e3e8d6")).toEqual([227, 232, 214]);
    expect(srgbBytes("#fff")).toEqual([255, 255, 255]);
    expect(srgbBytes("rgb(12, 34, 56)")).toEqual([12, 34, 56]);
  });

  it("gives undefined for an unset or unknown token", () => {
    expect(parseCssColor("")).toBeUndefined();
    expect(parseCssColor("var(--x)")).toBeUndefined();
    expect(parseCssColor("color-mix(in oklch, red, blue)")).toBeUndefined();
  });

  it("clamps colours outside the sRGB gamut", () => {
    const color = oklchToLinear({ l: 0.7, c: 0.4, h: 145, a: 1 });
    for (const channel of [color.r, color.g, color.b]) {
      expect(channel).toBeGreaterThanOrEqual(0);
      expect(channel).toBeLessThanOrEqual(1);
    }
  });
});

describe("transfer functions", () => {
  it("round-trip", () => {
    for (const value of [0, 0.002, 0.04, 0.5, 1]) {
      expect(linearToSrgb(srgbToLinear(value))).toBeCloseTo(value, 6);
    }
  });
});

describe("mixOklch", () => {
  it("takes the short way round the hue circle", () => {
    const from = { l: 0.4, c: 0.1, h: 350, a: 1 };
    const to = { l: 0.8, c: 0.1, h: 30, a: 1 };
    const mid = mixOklch(from, to, 0.5);
    expect(mid.l).toBeCloseTo(0.6);
    expect(mid.h).toBeCloseTo(10);
  });

  it("formats a colour CSS can read back", () => {
    const text = formatOklch({ l: 0.5, c: 0.1, h: 20, a: 0.5 });
    expect(parseOklch(text)).toEqual({ l: 0.5, c: 0.1, h: 20, a: 0.5 });
  });
});
