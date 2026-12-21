import { defineConfig } from "@playwright/test";

const port = Number(process.env.CRAYONS_TEST_PORT ?? 43119);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("CRAYONS_TEST_PORT must be a valid TCP port.");
}
const baseURL = "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./test",
  testMatch: "**/*.spec.ts",
  workers: process.env.CI ? 2 : 3,
  timeout: 25_000,
  expect: { timeout: 5000 },
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: {
    baseURL,
    viewport: { width: 1280, height: 830 },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: {
    // Let Playwright own the foreground process, even alongside a local preview.
    command: "npm run preview -- --ignore-lock --host 127.0.0.1 --port " + port,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
});
