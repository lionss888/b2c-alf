import { defineConfig, devices } from '@playwright/test';

const DEMO_URL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  use: {
    baseURL: DEMO_URL,
    testIdAttribute: 'data-test-id',
    trace: 'off',
  },
  webServer: {
    command: 'npm run build:demo && npm run preview:demo',
    url: DEMO_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 180000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
