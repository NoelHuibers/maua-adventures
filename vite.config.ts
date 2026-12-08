import { paraglideVitePlugin } from "@inlang/paraglide-js";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import messages from "./messages/en.json" with { type: "json" };
import { contentDate, crawlerFiles } from "./scripts/seo/vite-plugin.ts";
import { clientMessages } from "./src/build/client-messages.ts";
import { vercelOverrides } from "./src/build/static-pages.ts";
import { headerRoutes, legacyRoutes, localeRoutes } from "./src/build/vercel-routes.ts";
import { siteOrigin } from "./src/lib/site.ts";
import { designSitePaths, localizedSitePaths, sitePages } from "./src/lib/site-pages.ts";

/** Libraries ship "use client" directives for RSC; they are meaningless in these bundles. */
function onwarn<T extends { code?: string }>(warning: T, warn: (warning: T) => void): void {
  if (warning.code !== "MODULE_LEVEL_DIRECTIVE") {
    warn(warning);
  }
}

/** Every page the build writes as static HTML. The list is the only source; nothing is crawled. */
const prerenderedPaths = [...localizedSitePaths(), ...designSitePaths()];

const root = import.meta.dirname;

/** The Kanga border's masks, which stay files (see src/styles/designs/a-skin.css). */
const pindoMask = /\/src\/styles\/designs\/pindo\/[a-z]+\.svg$/u;
const buildDate = new Date().toISOString().slice(0, 10);

export default defineConfig({
  define: {
    "import.meta.env.VITE_BUILD_DATE": JSON.stringify(buildDate),
  },
  build: {
    rolldownOptions: { onwarn },
    // Small files become data URLs, except the border masks.
    assetsInlineLimit: (file) => (pindoMask.test(file) ? false : undefined),
  },
  plugins: [
    clientMessages(
      Object.keys(messages).filter((key) => !key.startsWith("$")),
      `${root}/src/lib/message-catalog.ts`,
    ),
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
          routes: [...headerRoutes(), ...legacyRoutes(sitePages), ...localeRoutes()],
        },
      },
    }),
    tailwindcss(),
    crawlerFiles({
      root,
      origin: siteOrigin,
      pages: sitePages,
      lastmod: contentDate(root, buildDate),
    }),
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
