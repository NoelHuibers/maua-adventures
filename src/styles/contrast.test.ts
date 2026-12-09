import { readFileSync } from "node:fs";
import { clampChroma, displayable, formatHex, parse, wcagContrast } from "culori";
import { describe, expect, it } from "vitest";
import { designs } from "#/lib/design.ts";
import { themeColors } from "./theme-colors.ts";

/** The custom properties declared in the block whose selector is exactly `selector`. */
function declarations(css: string, selector: string): Map<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) {
    throw new Error(`No block ${selector}`);
  }
  const end = css.indexOf("\n}", start);
  const tokens = new Map<string, string>();
  for (const match of css.slice(start, end).matchAll(/(?<name>--[\w-]+):\s*(?<value>[^;]+);/gu)) {
    const { name, value } = match.groups ?? {};
    if (name !== undefined && value !== undefined) {
      tokens.set(name, value.trim());
    }
  }
  return tokens;
}

/** Every direction in light and dark; dark inherits each token it does not set from light. */
const combinations = designs.flatMap((design) => {
  const css = readFileSync(new URL(`designs/${design}.css`, import.meta.url), "utf8");
  const light = declarations(css, `[data-design="${design}"]`);
  const dark = new Map([
    ...light,
    ...declarations(css, `[data-design="${design}"][data-theme="dark"]`),
  ]);
  return [
    { design, theme: "light", tokens: light },
    { design, theme: "dark", tokens: dark },
  ] as const;
});

function colour(tokens: Map<string, string>, name: string) {
  const value = tokens.get(name);
  const parsed = value === undefined ? undefined : parse(value);
  if (parsed === undefined) {
    throw new Error(`${name} is not a colour: ${String(value)}`);
  }
  return parsed;
}

/** Text and the surfaces it sits on: WCAG AA for normal text. */
const textPairs = [
  ["--foreground", "--background"],
  ["--foreground", "--card"],
  ["--field-foreground", "--field"],
  ["--card-foreground", "--card"],
  ["--primary", "--background"],
  ["--primary-foreground", "--primary"],
  ["--secondary-foreground", "--secondary"],
  ["--muted-foreground", "--background"],
  ["--muted-foreground", "--muted"],
  ["--muted-foreground", "--card"],
  ["--popover-foreground", "--popover"],
  ["--accent-foreground", "--accent"],
  ["--muted-foreground", "--popover"],
  ["--destructive", "--background"],
  ["--footer-foreground", "--footer"],
  ["--footer-muted", "--footer"],
  ["--footer-accent", "--footer"],
] as const;

/** Control edges, focus rings, route lines and the switch's moving icon: non-text contrast. */
const edgePairs = [
  ["--input", "--background"],
  ["--input", "--card"],
  ["--ring", "--background"],
  ["--ring", "--card"],
  ["--route", "--background"],
  ["--route", "--field"],
  ["--foreground", "--switch-thumb"],
] as const;

describe.each(combinations)("design $design, $theme", ({ design, theme, tokens }) => {
  it.each(textPairs)("%s on %s reaches 4.5:1", (text, surface) => {
    expect(wcagContrast(colour(tokens, text), colour(tokens, surface))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(edgePairs)("%s against %s reaches 3:1", (edge, surface) => {
    expect(wcagContrast(colour(tokens, edge), colour(tokens, surface))).toBeGreaterThanOrEqual(3);
  });

  it("keeps every colour inside sRGB", () => {
    for (const [name] of [...textPairs, ...edgePairs]) {
      expect(displayable(colour(tokens, name)), name).toBe(true);
    }
  });

  it("matches the theme-color meta to the background", () => {
    const background = clampChroma(colour(tokens, "--background"), "oklch");
    expect(formatHex(background)).toBe(themeColors[design][theme]);
  });
});

/** The mountain's own tokens (features/mountain/mountain.css), per preset in light and dark. */
const mountainCss = readFileSync(
  new URL("../features/mountain/mountain.css", import.meta.url),
  "utf8",
);
const mountains = designs.flatMap((preset) => {
  const light = declarations(mountainCss, `[data-mountain="${preset}"]`);
  const dark = new Map([
    ...light,
    ...declarations(mountainCss, `[data-theme="dark"] [data-mountain="${preset}"]`),
  ]);
  return [
    { preset, theme: "light", tokens: light },
    { preset, theme: "dark", tokens: dark },
  ] as const;
});

describe.each(mountains)("mountain $preset, $theme", ({ tokens }) => {
  it.each([
    ["--mtn-fg", "--mtn-bg"],
    ["--mtn-card-fg", "--mtn-card"],
    ["--mtn-muted-fg", "--mtn-card"],
    ["--mtn-route-fg", "--mtn-route"],
  ] as const)("%s on %s reaches 4.5:1", (text, surface) => {
    expect(wcagContrast(colour(tokens, text), colour(tokens, surface))).toBeGreaterThanOrEqual(4.5);
  });

  // The route lines on the still map are how the routes are told apart.
  it("draws the route lines at 3:1 against the map", () => {
    expect(
      wcagContrast(colour(tokens, "--mtn-route"), colour(tokens, "--mtn-bg")),
    ).toBeGreaterThanOrEqual(3);
  });
});
