import { paraglideVitePlugin } from "@inlang/paraglide-js";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import { vercelOverrides } from "./src/build/static-pages.ts";
import { legacyRoutes, localeRoutes } from "./src/build/vercel-routes.ts";
import { localizedSitePaths, sitePages } from "./src/lib/site-pages.ts";

/** Libraries ship "use client" directives for RSC; they are meaningless in these bundles. */
function onwarn<T extends { code?: string }>(warning: T, warn: (warning: T) => void): void {
  if (warning.code !== "MODULE_LEVEL_DIRECTIVE") {
    warn(warning);
  }
}

/** Every page the build writes as static HTML. The list is the only source; nothing is crawled. */
const prerenderedPaths = localizedSitePaths();

export default defineConfig({
  define: {
    "import.meta.env.VITE_BUILD_DATE": JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  build: {
    rolldownOptions: { onwarn },
  },
  plugins: [
    // Options live in project.inlang/paraglide.config.ts, shared with `pnpm i18n`.
    paraglideVitePlugin({ project: "./project.inlang", outdir: "./src/paraglide" }),
    devtools(),
    nitro({
      rolldownConfig: { onwarn },
      // Only used by the Vercel preset, which the build picks on Vercel (VERCEL=1).
      vercel: {
        config: {
          version: 3,
          overrides: vercelOverrides(prerenderedPaths),
          routes: [...legacyRoutes(sitePages), ...localeRoutes()],
        },
      },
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
