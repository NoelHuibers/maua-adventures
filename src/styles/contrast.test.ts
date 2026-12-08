import { readFileSync } from "node:fs";
import { clampChroma, displayable, formatHex, parse, wcagContrast } from "culori";
import { describe, expect, it } from "vitest";
import { themeColors } from "./theme-colors.ts";

const css = readFileSync(new URL("tokens.css", import.meta.url), "utf8");

/** The custom properties declared in the first block whose selector is exactly `selector`. */
function declarations(selector: string): Map<string, string> {
  const start = css.indexOf(`${selector} {`);
  const end = css.indexOf("}", start);
  const block = css.slice(start, end);
  const tokens = new Map<string, string>();
  for (const match of block.matchAll(/(?<name>--[\w-]+):\s*(?<value>[^;]+);/gu)) {
    const { name, value } = match.groups ?? {};
    if (name !== undefined && value !== undefined) {
      tokens.set(name, value.trim());
    }
  }
  return tokens;
}

const light = declarations(":root");
const themes = {
  light,
  // Dark inherits every token it does not set from :root.
  dark: new Map([...light, ...declarations('[data-theme="dark"]')]),
} as const;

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
] as const;

/** Control edges, focus rings and the switch's moving icon: WCAG non-text contrast. */
const edgePairs = [
  ["--input", "--background"],
  ["--input", "--card"],
  ["--ring", "--background"],
  ["--ring", "--card"],
  ["--foreground", "--switch-thumb"],
] as const;

describe.each(Object.entries(themes))("%s tokens", (theme, tokens) => {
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
    expect(formatHex(background)).toBe(themeColors[theme as keyof typeof themeColors]);
  });
});
