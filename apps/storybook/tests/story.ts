import type { Page } from '@playwright/test';

/** Opens a story without the Storybook interface. */
export const openStory = async (page: Page, id: string, globals: Record<string, string> = {}) => {
  const values = Object.entries(globals).map(([name, value]) => `${name}:${value}`);
  await page.goto(`/iframe.html?id=${id}&globals=${values.join(';')}`);
  await page.locator('.alp-AlpzenProvider').first().waitFor();
  await page.evaluate(() => document.fonts.ready);
};
