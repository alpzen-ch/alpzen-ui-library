import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { openStory } from './story.js';

const style = (locator: Locator, property: string) =>
  locator.evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property);

const choiceStories = [
  'components-checkbox--states',
  'components-checkbox--layout',
  'components-radio--group',
  'components-switch--states',
  'components-switch--layout',
  'examples-settings-form--overview',
];

for (const id of choiceStories) {
  for (const dir of ['ltr', 'rtl']) {
    test(`${id} ${dir}: reacts to clicks on the visible control`, async ({ page }) => {
      await openStory(page, id, { dir });
      const inputs = page.locator('input:is([type=checkbox], [type=radio]):enabled');
      expect(await inputs.count()).toBeGreaterThan(0);
      for (const input of await inputs.all()) {
        const before = await input.isChecked();
        const isRadio = (await input.getAttribute('type')) === 'radio';
        const indicator = input.locator('xpath=following-sibling::span[1]');
        await indicator.scrollIntoViewIfNeeded();
        const box = (await indicator.boundingBox())!;
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await expect(input).toBeChecked({ checked: isRadio || !before });
      }
    });
  }
}

test('controls in one row have the same height in every density', async ({ page }) => {
  await openStory(page, 'theme-density--compare');
  for (const [density, height] of [
    ['compact', 28],
    ['comfortable', 32],
    ['spacious', 40],
  ]) {
    const heights = await page
      .locator(`[data-density=${density}] [data-row] > *`)
      .evaluateAll((elements) => elements.map((e) => e.getBoundingClientRect().height));
    expect(heights).toEqual([height, height, height, height]);
  }
});

test('buttons show hover and press', async ({ page }) => {
  await openStory(page, 'components-button--appearance');
  for (const name of ['Primary', 'Secondary', 'Outline', 'Subtle']) {
    const button = page.getByRole('button', { name, exact: true });
    const rest = await style(button, 'background-color');
    await button.hover();
    await expect(button).not.toHaveCSS('background-color', rest);
    await page.mouse.down();
    await expect(button).toHaveCSS('transform', 'matrix(0.98, 0, 0, 0.98, 0, 0)');
    await page.mouse.up();
  }
});

test('nothing moves with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const id of ['components-accordion--cards', 'examples-saas-dashboard--overview']) {
    await openStory(page, id);
    const slow = await page.locator('.alp-AlpzenProvider *').evaluateAll((elements) =>
      elements
        .filter((element) =>
          getComputedStyle(element)
            .transitionDuration.split(',')
            .some((duration) => parseFloat(duration) > 0.001),
        )
        .map((element) => element.className),
    );
    expect(slow).toEqual([]);
  }
});

test('light can be adjusted with tokens', async ({ page }) => {
  await openStory(page, 'components-card--default');
  const card = page.locator('.alp-Card').first();
  const before = await style(card, 'box-shadow');
  await page
    .locator('.alp-AlpzenProvider')
    .first()
    .evaluate((element) => (element as HTMLElement).style.setProperty('--alp-lightOffsetX', '1'));
  expect(before).toContain('0px 8px 28px');
  expect(await style(card, 'box-shadow')).toContain('8px 8px 28px');
});

test('pages do not scroll sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const id of ['examples-settings-form--spacious', 'examples-saas-dashboard--spacious']) {
    await openStory(page, id);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow, id).toBeLessThanOrEqual(0);
  }
});
