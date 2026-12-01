import { defineConfig, devices } from "@playwright/test";

// Focused checks for the primary Engineering Studio route and planner in the
// engines available to the local runner: Chromium desktop/phone and WebKit.
export default defineConfig({
  testDir: "./tests/browser",
  testMatch: "**/engineering-compat.spec.ts",
  forbidOnly: true,
  fullyParallel: true,
  retries: 0,
  workers: 2,
  timeout: 45000,
  reporter: [["list"], ["json", { outputFile: "artifacts/engineering-compat/results.json" }]],
  outputDir: "test-results/engineering-compat",
  use: {
    baseURL: "http://127.0.0.1:3042",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "chromium-phone", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "webkit-desktop", use: { browserName: "webkit", viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: "RECRUITER_PORTAL_ENABLED=true npm run start -- --hostname 127.0.0.1 --port 3042",
    url: "http://127.0.0.1:3042/engineering",
    reuseExistingServer: true,
    timeout: 180000,
  },
});
