import { paraglideVitePlugin } from "@inlang/paraglide-js";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { vercelOverrides } from "./src/build/static-pages.ts";
import { sitePages } from "./src/lib/site-pages.ts";

/** Libraries ship "use client" directives for RSC; they are meaningless in these bundles. */
function onwarn<T extends { code?: string }>(warning: T, warn: (warning: T) => void): void {
  if (warning.code !== "MODULE_LEVEL_DIRECTIVE") {
    warn(warning);
  }
}

/** Every page the build writes as static HTML. The list is the only source; nothing is crawled. */
const prerenderedPaths: readonly string[] = sitePages;

export default defineConfig({
  build: {
    rolldownOptions: { onwarn },
  },
  plugins: [
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./src/paraglide",
      strategy: ["url", "baseLocale"],
    }),
    devtools(),
    nitro({
      rolldownConfig: { onwarn },
      // Only used by the Vercel preset, which the build picks on Vercel (VERCEL=1).
      vercel: { config: { version: 3, overrides: vercelOverrides(prerenderedPaths) } },
    }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        autoSubfolderIndex: false,
        failOnError: true,
      },
      pages: prerenderedPaths.map((path) => ({ path })),
    }),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
});
