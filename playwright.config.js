import { defineConfig, devices } from '@playwright/test';

const serverCommand = process.platform === 'win32'
  ? 'npm.cmd run dev -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock'
  : 'npm run dev -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.js',
  fullyParallel: true,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: serverCommand,
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
