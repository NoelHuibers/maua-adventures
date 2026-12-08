import type { Design } from "#/lib/design.ts";

type Colours = { readonly light: string; readonly dark: string };

/**
 * The page background of each direction and theme as hex, for `<meta name="theme-color">`,
 * which browsers use to tint their own chrome. Mirrors --background in styles/designs/*.css;
 * contrast.test.ts checks.
 */
export const themeColors: Readonly<Record<Design, Colours>> = {
  a: { light: "#f9f7ee", dark: "#0b142f" },
  b: { light: "#fbfaf7", dark: "#0e1611" },
  c: { light: "#edf5fb", dark: "#090c1c" },
};
