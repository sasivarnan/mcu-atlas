import { defineConfig, devices } from '@playwright/test';

const testUrl = process.env.MCU_ATLAS_TEST_URL;
const basePath = process.env.MCU_ATLAS_BASE_PATH ?? '/';
const baseURL = (testUrl ?? `http://127.0.0.1:4328${basePath}`).replace(/\/?$/, '/');
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;

export default defineConfig({
  testDir: './tests/browser',
  workers: 1,
  use: {
    ...devices['Pixel 7'],
    baseURL,
    launchOptions: { executablePath },
  },
  webServer: testUrl ? undefined : {
    command: 'npm run preview -- --ignore-lock --host 127.0.0.1 --port 4328',
    url: baseURL,
    env: { ASTRO_TELEMETRY_DISABLED: '1' },
  },
});
