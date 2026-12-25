import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import axeCore from 'axe-core';
import type { AxeResults } from 'axe-core';
import { openStory } from './story.js';

const index = JSON.parse(
  readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8'),
) as { entries: Record<string, { id: string; type: string }> };
const stories = Object.values(index.entries).filter(({ type }) => type === 'story');

for (const { id } of stories) {
  for (const theme of ['light', 'dark']) {
    test(`${id} ${theme}`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      // The story decides about density with its own globals.
      await openStory(page, id, { theme });
      // Soft, so that a visual change does not hide the checks below.
      await expect.soft(page).toHaveScreenshot(`${id}-${theme}.png`, { fullPage: true });

      await page.evaluate(axeCore.source);
      const violations = await page.evaluate(async () => {
        const { axe } = window as unknown as { axe: typeof axeCore };
        // Storybook runs axe as well, and only one run at a time is possible.
        const run = async (retries = 50): Promise<AxeResults> => {
          try {
            return await axe.run('.alp-AlpzenProvider');
          } catch (error) {
            if (!retries || !String(error).includes('already running')) throw error;
            await new Promise((resolve) => setTimeout(resolve, 100));
            return run(retries - 1);
          }
        };
        const result = await run();
        return result.violations.map(({ id, nodes }) => `${id}: ${nodes[0]?.html}`);
      });
      expect(violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}
