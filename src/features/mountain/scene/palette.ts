import {
  type LinearColor,
  linearToSrgb,
  type Oklch,
  oklchToLinear,
  parseCssColor,
  parseOklch,
} from "../css-color.ts";

/** A token as the shaders take it: sRGB-encoded channels and alpha. */
export type Ink = { readonly rgb: readonly [number, number, number]; readonly alpha: number };

const tokens = [
  "bg",
  "fg",
  "route",
  "route-muted",
  "contour",
  "ink",
  "snow",
  "shade",
  "tint-farm",
  "tint-forest",
  "tint-moor",
  "tint-desert",
  "tint-ice",
  "relief-contour",
  "side",
  "base",
  "night",
  "violet",
  "rose",
  "apricot",
  "headlamp",
  "star",
] as const;

/** A colour token of the scene, `--mtn-<name>` in mountain.css. */
export type Token = (typeof tokens)[number];

/** The scene's colours, read from the `--mtn-*` tokens of the host element. */
export type Palette = {
  readonly ink: (token: Token) => Ink;
  /** The token as OKLCH, for blending the sky; black when it is written another way. */
  readonly oklch: (token: Token) => Oklch;
  readonly dark: boolean;
};

const black: LinearColor = { r: 0, g: 0, b: 0, a: 1 };

/** An OKLCH colour as the shaders take it. */
export function oklchInk(color: Oklch): Ink {
  return toInk(oklchToLinear(color));
}

function toInk(color: LinearColor): Ink {
  return {
    rgb: [linearToSrgb(color.r), linearToSrgb(color.g), linearToSrgb(color.b)],
    alpha: color.a,
  };
}

/**
 * Reads the tokens. The shaders mix sRGB values directly, as the design comps do, so a flat ink
 * on the canvas is exactly the colour CSS paints next to it.
 */
export function readPalette(host: HTMLElement): Palette {
  const style = getComputedStyle(host);
  const raw = new Map(tokens.map((token) => [token, style.getPropertyValue(`--mtn-${token}`)]));
  const inks = new Map(
    tokens.map((token) => [token, toInk(parseCssColor(raw.get(token) ?? "") ?? black)] as const),
  );
  return {
    ink: (token) => inks.get(token) ?? toInk(black),
    oklch: (token) => parseOklch(raw.get(token) ?? "") ?? { l: 0, c: 0, h: 0, a: 1 },
    dark: document.documentElement.dataset["theme"] === "dark",
  };
}

/** Calls `onChange` when the page switches between light and dark. */
export function watchTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
