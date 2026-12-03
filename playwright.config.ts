import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  // Fail CI if test.only is accidentally left in a spec file.
  forbidOnly: !!process.env.CI,
  // Retry flaky browser/timing issues in CI, but fail fast locally.
  retries: process.env.CI ? 2 : 0,
  // Use a single worker on CI runners to avoid resource contention.
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    // Capture a Playwright trace only when retrying a failed test.
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Serve the built `dist/` bundle via `vite preview` so E2E tests verify production output.
  // Invoking vite.js directly with node avoids shell wrapper processes hanging on Windows shutdown.
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
