/**
 * Reads the colour tokens of the mountain (OKLCH, hex or rgb, as CSS writes them) into the
 * linear sRGB values WebGL shaders blend in.
 */

/** A colour in linear sRGB, each channel 0..1, with its alpha. */
export type LinearColor = {
  readonly r: number;
  readonly g: number;
  readonly b: number;
  readonly a: number;
};

/** An OKLCH colour: lightness 0..1, chroma, hue in degrees, alpha 0..1. */
export type Oklch = {
  readonly l: number;
  readonly c: number;
  readonly h: number;
  readonly a: number;
};

const oklchPattern =
  /^oklch\(\s*(?<l>[\d.]+)(?<lp>%?)\s+(?<c>[\d.]+)\s+(?<h>[\d.-]+)(?:deg)?\s*(?:\/\s*(?<a>[\d.]+)(?<ap>%?))?\s*\)$/iu;
const rgbPattern =
  /^rgba?\(\s*(?<r>[\d.]+)[\s,]+(?<g>[\d.]+)[\s,]+(?<b>[\d.]+)\s*(?:[,/]\s*(?<a>[\d.]+)(?<ap>%?))?\s*\)$/iu;
const hexPattern = /^#(?<hex>[\da-f]{3}|[\da-f]{6})$/iu;

function percentOr(value: string | undefined, percent: string | undefined, fallback: number) {
  if (value === undefined) {
    return fallback;
  }
  return Number(value) / (percent === "%" ? 100 : 1);
}

/** sRGB transfer function, encoded 0..1 to linear 0..1. */
export function srgbToLinear(value: number): number {
  return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** Inverse of `srgbToLinear`. */
export function linearToSrgb(value: number): number {
  return value <= 0.003_130_8 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;
}

/** Parses `oklch(L C H [/ A])`, or returns undefined for anything else. */
export function parseOklch(text: string): Oklch | undefined {
  const groups = oklchPattern.exec(text.trim())?.groups;
  if (groups === undefined) {
    return;
  }
  return {
    l: percentOr(groups["l"], groups["lp"], 0),
    c: Number(groups["c"]),
    h: Number(groups["h"]),
    a: percentOr(groups["a"], groups["ap"], 1),
  };
}

/** OKLCH to linear sRGB (Björn Ottosson's OKLab matrices), clamped to the sRGB gamut. */
export function oklchToLinear({ l, c, h, a }: Oklch): LinearColor {
  const hue = (h * Math.PI) / 180;
  const labA = c * Math.cos(hue);
  const labB = c * Math.sin(hue);
  const lms = [
    (l + 0.396_337_777_4 * labA + 0.215_803_757_3 * labB) ** 3,
    (l - 0.105_561_345_8 * labA - 0.063_854_172_8 * labB) ** 3,
    (l - 0.089_484_177_5 * labA - 1.291_485_548 * labB) ** 3,
  ] as const;
  const [L, M, S] = lms;
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  return {
    r: clamp(4.076_741_662_1 * L - 3.307_711_591_3 * M + 0.230_969_929_2 * S),
    g: clamp(-1.268_438_004_6 * L + 2.609_757_401_1 * M - 0.341_319_396_5 * S),
    b: clamp(-0.004_196_086_3 * L - 0.703_418_614_7 * M + 1.707_614_701 * S),
    a,
  };
}

function fromSrgbBytes([r = 0, g = 0, b = 0]: readonly number[], a: number): LinearColor {
  return { r: srgbToLinear(r / 255), g: srgbToLinear(g / 255), b: srgbToLinear(b / 255), a };
}

/**
 * Parses a CSS colour as `getComputedStyle` returns a custom property: `oklch()`, `rgb()` or a
 * hex colour. Anything else (an empty or unset token) gives undefined.
 */
export function parseCssColor(text: string): LinearColor | undefined {
  const oklch = parseOklch(text);
  if (oklch !== undefined) {
    return oklchToLinear(oklch);
  }
  const rgb = rgbPattern.exec(text.trim())?.groups;
  if (rgb !== undefined) {
    return fromSrgbBytes(
      [Number(rgb["r"]), Number(rgb["g"]), Number(rgb["b"])],
      percentOr(rgb["a"], rgb["ap"], 1),
    );
  }
  const hex = hexPattern.exec(text.trim())?.groups?.["hex"];
  if (hex === undefined) {
    return;
  }
  const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex;
  const bytes = [0, 2, 4].map((at) => Number.parseInt(full.slice(at, at + 2), 16));
  return fromSrgbBytes(bytes, 1);
}

/** Mixes two OKLCH colours along the shorter way round the hue circle. */
export function mixOklch(from: Oklch, to: Oklch, t: number): Oklch {
  let delta = to.h - from.h;
  if (delta > 180) {
    delta -= 360;
  } else if (delta < -180) {
    delta += 360;
  }
  const mix = (a: number, b: number) => a + (b - a) * t;
  return {
    l: mix(from.l, to.l),
    c: mix(from.c, to.c),
    h: (from.h + delta * t + 360) % 360,
    a: mix(from.a, to.a),
  };
}

/** Writes an OKLCH colour as CSS. */
export function formatOklch({ l, c, h, a }: Oklch): string {
  const alpha = a < 1 ? ` / ${a.toFixed(3)}` : "";
  return `oklch(${l.toFixed(4)} ${c.toFixed(4)} ${h.toFixed(2)}${alpha})`;
}
