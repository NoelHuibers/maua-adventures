import { defineConfig } from "@inlang/paraglide-js";

/**
 * Compiler options for both the Vite plugin and `pnpm i18n`, so the runtime the tests import
 * is the one the site ships. The URL is the only source of the page's language; English, the
 * base locale, has no prefix. Paths never end in a slash: `/de`, not `/de/`.
 */
export default defineConfig({
  outdir: "./src/paraglide",
  strategy: ["url", "baseLocale"],
  trailingSlash: "never",
});
