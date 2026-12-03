import { existsSync } from 'node:fs';
import { chromium, defineConfig } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://127.0.0.1:4173';
// The chromium channel uses the full bundled browser, not a separately installed headless shell.
const channel = existsSync(chromium.executablePath())
  ? 'chromium' : process.platform === 'win32' ? 'msedge' : undefined;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 2,
  retries: 0,
  forbidOnly: true,
  timeout: 45_000,
  expect: { timeout: 7_000 },
  outputDir: './test-results',
  reporter: 'list',
  use: {
    baseURL, browserName: 'chromium', channel,
    viewport: { width: 1440, height: 900 },
    locale: 'en-US', timezoneId: 'UTC', colorScheme: 'light', reducedMotion: 'reduce',
    screenshot: 'only-on-failure', trace: 'retain-on-failure',
  },
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: 'node scripts/preview.mjs',
    url: baseURL,
    env: { PORT: '4173' },
    reuseExistingServer: false,
    timeout: 15_000,
  },
});
