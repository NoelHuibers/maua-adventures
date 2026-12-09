import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

/** Another port (E2E_PORT) lets two worktrees run the tests at the same time. */
const PORT = Number(process.env["E2E_PORT"] ?? 3231);
const BASE_URL = `http://127.0.0.1:${PORT}`;

/** End-to-end tests run against a production build served by the Node server. */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env["CI"]),
  retries: process.env["CI"] ? 1 : 0,
  reporter: process.env["CI"] ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    // The accessibility matrix sets its own viewports, so one browser runs it.
    { name: "mobile", use: { ...devices["Pixel 7"] }, testIgnore: /(?:a11y|keyboard)\.spec\.ts$/u },
  ],
  webServer: {
    command: "pnpm build && node .output/server/index.mjs",
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 240_000,
    env: { NODE_ENV: "production", PORT: String(PORT), HOST: "127.0.0.1" },
  },
});
