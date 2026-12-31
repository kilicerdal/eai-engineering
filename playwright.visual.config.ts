import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/visual",
  outputDir: "./test-results/visual",
  snapshotPathTemplate: "{testDir}/references/{platform}/{projectName}/{arg}{ext}",
  updateSnapshots: "none",
  reporter: "list",
  expect: {
    toHaveScreenshot: { animations: "disabled", scale: "css", maxDiffPixels: 30 },
  },
  use: {
    baseURL: `http://127.0.0.1:${Number(process.env.VISUAL_PORT ?? 3100)}`,
    browserName: "chromium",
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    locale: "en-US",
    timezoneId: "UTC",
    serviceWorkers: "block",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
