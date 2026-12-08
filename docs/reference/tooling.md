<!-- Sources (verbatim):
     /home/huibers/repos/nueslify/{biome.jsonc,tsconfig.json,vite.config.ts,vitest.config.ts,.github/workflows/ci.yml,.gitignore}
     /home/huibers/repos/nueslify/e2e/helpers.ts (expectNoA11yViolations)
     /home/huibers/repos/nueslify/src/components/theme.tsx (ScriptOnce no-flash pattern)
     /home/huibers/repos/field/.github/dependabot.yml
     See docs/conventions.md for what to change for Maua. -->

# Tooling reference (nueslify unless noted)

## biome.jsonc

```jsonc
{
  "$schema": "./node_modules/@biomejs/biome/configuration_schema.json",
  "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true, "defaultBranch": "main" },
  "files": {
    "ignoreUnknown": true,
    "includes": [
      "**",
      "!**/routeTree.gen.ts",
      "!drizzle",
      // Vendored, unmodifiable brand assets (Spotify logos) and static files.
      "!public"
    ]
  },
  "formatter": { "enabled": true, "indentStyle": "space", "indentWidth": 2, "lineWidth": 100 },
  "javascript": {
    "formatter": { "quoteStyle": "double", "semicolons": "always", "trailingCommas": "all" }
  },
  "css": { "parser": { "cssModules": false, "tailwindDirectives": true } },
  "assist": { "enabled": true, "actions": { "source": { "organizeImports": "on" } } },
  "linter": {
    "enabled": true,
    "rules": {
      // Every rule Biome has, every group at error severity. The handful of exceptions are
      // documented in the first override below.
      "preset": "all",
      "a11y": "error",
      "complexity": "error",
      "correctness": "error",
      "performance": "error",
      "security": "error",
      "style": "error",
      "suspicious": "error",
      "nursery": {
        "useSortedClasses": {
          "level": "error",
          "fix": "safe",
          "options": { "functions": ["cn", "cva"] }
        }
      }
    }
  },
  "overrides": [
    {
      "includes": ["**"],
      "linter": {
        "rules": {
          "complexity": {
            // `void promise` is how we mark intentionally un-awaited promises (event handlers).
            "noVoid": "off",
            // Contradicts TypeScript's `noPropertyAccessFromIndexSignature` (process.env["X"]).
            "useLiteralKeys": "off",
            "noExcessiveLinesPerFunction": {
              "level": "error",
              "options": { "maxLines": 120, "skipBlankLines": true }
            }
          },
          "correctness": {
            // Rules for other frameworks (Qwik, Solid) that the "all" preset switches on.
            "useQwikValidLexicalScope": "off",
            "noSolidDestructuredProps": "off"
          },
          "performance": {
            "useSolidForComponent": "off",
            // Next.js rule (`next/image`); plain <img> with explicit size + lazy loading is right here.
            "noImgElement": "off",
            // The React Compiler memoizes inline callbacks; manual useCallback would be noise.
            "noJsxPropsBind": "off"
          },
          "style": {
            "noExcessiveLinesPerFile": {
              "level": "error",
              "options": { "maxLines": 300, "skipBlankLines": true }
            },
            // Next.js rule; TanStack Start's root route renders <head> itself.
            "noHeadElement": "off",
            // Conditional rendering in JSX is built on ternaries; `noNestedTernary` stays on.
            "noTernary": "off",
            // The UI is English-only; this rule exists to force i18n message catalogues.
            "noJsxLiterals": "off",
            // Sizes, timeouts and limits read better inline; meaningful values are named constants.
            "noMagicNumbers": "off",
            // TanStack file routes export `Route` before the components it references.
            "useExportsLast": "off",
            "useConsistentTypeDefinitions": { "level": "error", "options": { "style": "type" } },
            "useNamingConvention": {
              "level": "error",
              "options": {
                "strictCase": false,
                "conventions": [
                  {
                    // External contracts: env vars (SCREAMING_CASE), Spotify/tagesschau JSON
                    // (snake_case), HTTP methods in route handlers (GET/POST).
                    "selector": { "kind": "objectLiteralProperty" },
                    "formats": ["camelCase", "CONSTANT_CASE", "snake_case", "PascalCase"]
                  },
                  {
                    // Includes PascalCase for third-party globals such as `MusicKit` and `YT`.
                    "selector": { "kind": "typeProperty" },
                    "formats": ["camelCase", "CONSTANT_CASE", "snake_case", "PascalCase"]
                  }
                ]
              }
            }
          }
        }
      }
    },
    {
      // Server code runs on Node: Node built-ins and `process` are expected there.
      "includes": [
        "src/server/**",
        "src/routes/api/**",
        "scripts/**",
        "test/**",
        "e2e/**",
        "*.config.ts"
      ],
      "linter": { "rules": { "correctness": { "noNodejsModules": "off" } } }
    },
    {
      // The only places allowed to read process.env directly.
      "includes": ["src/server/env.ts", "src/server/logger.ts", "*.config.ts", "test/**", "e2e/**"],
      "linter": { "rules": { "style": { "noProcessEnv": "off" } } }
    },
    {
      // Tooling configs must default-export.
      "includes": ["*.config.ts"],
      "linter": { "rules": { "style": { "noDefaultExport": "off" } } }
    },
    {
      // TanStack Router file conventions: `$.ts`, `_app.tsx`, `__root.tsx`, and route modules that
      // export `Route` while keeping their page component private (the router plugin handles HMR).
      "includes": ["src/routes/**"],
      "linter": {
        "rules": {
          "style": { "useFilenamingConvention": "off", "useComponentExportOnlyModules": "off" }
        }
      }
    },
    {
      // Binary formats, hashing and PRNGs are bit twiddling by nature.
      "includes": ["src/lib/wav.ts", "src/lib/async.ts", "src/server/http.ts"],
      "linter": { "rules": { "suspicious": { "noBitwiseOperators": "off" } } }
    },
    {
      // Generated by the shadcn CLI. Formatted and type-checked like everything else, but kept
      // close to upstream so `shadcn add` updates stay diffable.
      "includes": ["src/components/ui/**"],
      "linter": {
        "rules": {
          "performance": { "noNamespaceImport": "off" },
          "security": { "noSecrets": "off" },
          "style": {
            "noImplicitBoolean": "off",
            "noNestedTernary": "off",
            "useComponentExportOnlyModules": "off"
          },
          "a11y": { "useSemanticElements": "off", "noLabelWithoutControl": "off" }
        }
      }
    },
    {
      "includes": ["**/*.test.ts", "**/*.test.tsx", "e2e/**", "test/**"],
      "linter": {
        "rules": {
          // Inline regex assertions and async mock implementations are idiomatic in tests.
          "complexity": { "noExcessiveLinesPerFunction": "off" },
          "performance": { "useTopLevelRegex": "off" },
          "style": { "noNonNullAssertion": "off" },
          "security": { "noSecrets": "off" },
          "suspicious": { "useAwait": "off" }
        }
      }
    }
  ]
}
```

## tsconfig.json

```json
{
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules", ".output", ".nitro", ".tanstack", "dist", "coverage"],
  "compilerOptions": {
    "target": "ES2023",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "types": ["vite/client", "node"],

    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "isolatedModules": true,
    "resolveJsonModule": true,
    "noEmit": true,
    "skipLibCheck": true,

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noPropertyAccessFromIndexSignature": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "allowUnreachableCode": false,
    "allowUnusedLabels": false,
    "noUncheckedSideEffectImports": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

## vite.config.ts

```ts
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

/** Libraries ship "use client" directives for RSC; they are meaningless in these bundles. */
function onwarn<T extends { code?: string }>(warning: T, warn: (warning: T) => void): void {
  if (warning.code !== "MODULE_LEVEL_DIRECTIVE") {
    warn(warning);
  }
}

export default defineConfig({
  build: {
    rolldownOptions: { onwarn },
    // TIDAL's player SDK (~820 kB, with Shaka Player) is a lazy chunk, only fetched when a
    // TIDAL song plays; the main bundle stays small.
    chunkSizeWarningLimit: 900,
  },
  plugins: [
    devtools(),
    nitro({ rolldownConfig: { onwarn } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
});
```

## vitest.config.ts

```ts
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
      exclude: ["src/routeTree.gen.ts", "src/components/ui/**", "src/**/*.test.{ts,tsx}"],
    },
    projects: [
      {
        extends: true,
        test: {
          name: "server",
          environment: "node",
          include: ["src/server/**/*.test.ts", "src/lib/**/*.test.ts"],
          setupFiles: ["./test/setup-server.ts"],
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
```

## e2e/helpers.ts: axe check

```ts
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

export async function expectNoA11yViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    // The TanStack devtools button only exists in development builds.
    .exclude("[data-testid='tanstack_devtools']")
    .analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
}
```

## .github/workflows/ci.yml

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  check:
    name: Lint, types & unit tests
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec biome ci .
      - run: pnpm typecheck
      - run: pnpm test:coverage

  e2e:
    name: End-to-end
    runs-on: ubuntu-latest
    needs: check
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm test:e2e
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report
          retention-days: 7
```

## .github/dependabot.yml (field)

```yaml
version: 2

# Weekly, grouped per ecosystem so routine updates arrive as one pull request each.
# Major versions stay separate because they need a closer look.
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
      day: monday
    open-pull-requests-limit: 5
    groups:
      npm-minor-and-patch:
        update-types: [minor, patch]

  - package-ecosystem: cargo
    directory: /
    schedule:
      interval: weekly
      day: monday
    open-pull-requests-limit: 5
    groups:
      cargo-minor-and-patch:
        update-types: [minor, patch]

  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
      day: monday
    groups:
      actions:
        patterns: ["*"]
```

## .gitignore

```gitignore
# dependencies
node_modules
.pnpm-store

# build output
dist
.output
.nitro
.tanstack
.vercel
.vinxi

# local data (SQLite databases, generated audio)
.data

# testing
coverage
playwright-report
test-results
blob-report

# env
.env
.env*.local

# misc
.DS_Store
*.pem
*.log
*.tsbuildinfo
```

## No-flash theme script with TanStack's `ScriptOnce` (`src/components/theme.tsx`, excerpt)

nueslify toggles a `.dark` class with dark as the default; Maua uses field's `data-theme` and
the OS as the default (see theme-switch.md section 4), but this is the minimal TanStack way to
inline a script.

```tsx
import { ScriptOnce } from "@tanstack/react-router";
import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { resolveTheme, THEME_STORAGE_KEY, type Theme, ThemeContext } from "./theme-context.ts";

/** Runs before first paint so the page never flashes the wrong theme. Dark is the house style. */
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}")||"dark";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

const DARK_QUERY = "(prefers-color-scheme: dark)";

export function ThemeScript() {
  return <ScriptOnce>{THEME_SCRIPT}</ScriptOnce>;
}
```
