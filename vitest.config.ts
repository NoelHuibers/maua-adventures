import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [viteReact()],
  test: {
    restoreMocks: true,
    unstubEnvs: true,
    unstubGlobals: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/routeTree.gen.ts", "src/paraglide/**", "src/**/*.test.{ts,tsx}"],
    },
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          environment: "node",
          // Vitest skips CSS by default; the script font stylesheets are looked up by URL.
          css: { include: [/script-fonts/u] },
          include: [
            "src/lib/**/*.test.ts",
            "src/build/**/*.test.ts",
            "src/server/**/*.test.ts",
            "src/content/**/*.test.ts",
            "src/styles/**/*.test.ts",
            "test/**/*.test.ts",
          ],
        },
      },
      {
        extends: true,
        test: {
          name: "ui",
          environment: "happy-dom",
          include: ["src/components/**/*.test.tsx", "src/features/**/*.test.{ts,tsx}"],
          setupFiles: ["./test/setup-ui.ts"],
        },
      },
    ],
  },
});
