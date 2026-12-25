import { defineConfig } from '@playwright/test';

const port = 6007;

/** Tests the built Storybook in a real browser. Run `npm run build:storybook` first. */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'dot',
  snapshotPathTemplate: '{testDir}/screenshots/{arg}{ext}',
  // Text is drawn slightly differently from machine to machine.
  expect: { toHaveScreenshot: { maxDiffPixels: 20, threshold: 0.1 } },
  use: {
    baseURL: `http://localhost:${port}`,
    viewport: { width: 1200, height: 760 },
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: `vite preview --outDir storybook-static --port ${port} --strictPort`,
    port,
    reuseExistingServer: false,
  },
});
