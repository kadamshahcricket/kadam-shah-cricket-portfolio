import { defineConfig, devices } from "@playwright/test";

const serverCommand =
  process.platform === "win32"
    ? "npm.cmd run dev -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock"
    : "npm run dev -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock";

const built = process.env.TEST_BUILD === "1";
const baseURL = built ? "http://127.0.0.1:4275" : "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.spec.js",
  fullyParallel: true,
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: built ? "node scripts/serve.js" : serverCommand,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
