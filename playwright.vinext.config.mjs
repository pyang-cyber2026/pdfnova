import {defineConfig} from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: [
    "reliability-smoke.e2e.mjs",
    "merge-intake.e2e.mjs",
    "ocr-low-resolution-safety.e2e.mjs",
  ],
  timeout: 180_000,
  expect: {timeout: 20_000},
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: "line",
  use: {
    baseURL: "http://127.0.0.1:4174",
    headless: true,
    acceptDownloads: true,
    trace: "retain-on-failure",
    viewport: {width: 1440, height: 1000},
  },
  webServer: {
    command: "npm run start:vinext -- --host 127.0.0.1 --port 4174",
    url: "http://127.0.0.1:4174/",
    timeout: 120_000,
    reuseExistingServer: false,
  },
});
