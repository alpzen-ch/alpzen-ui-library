import { defineConfig } from '@playwright/test';

const port = 6007;

/** Tests the built Storybook in a real browser. Run `npm run build:storybook` first. */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['list'], ['github'], ['html', { open: 'never' }]] : 'dot',
  snapshotPathTemplate: '{testDir}/screenshots/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixels: 20, threshold: 0.1 } },
  use: {
    baseURL: `http://localhost:${port}`,
    viewport: { width: 1200, height: 760 },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        launchOptions: {
          // Draws text independently of the font settings of the machine, so that the
          // screenshots also match in CI.
          args: [
            '--font-render-hinting=none',
            '--disable-lcd-text',
            '--disable-font-subpixel-positioning',
          ],
        },
      },
    },
    // Behavior and accessibility only. Every browser draws text differently.
    { name: 'firefox', use: { browserName: 'firefox' }, ignoreSnapshots: true },
    { name: 'webkit', use: { browserName: 'webkit' }, ignoreSnapshots: true },
  ],
  webServer: {
    command: `vite preview --outDir storybook-static --port ${port} --strictPort`,
    port,
    reuseExistingServer: false,
  },
});
