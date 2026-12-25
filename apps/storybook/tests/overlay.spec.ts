import { expect, test } from '@playwright/test';
import { openStory } from './story.js';

test.describe('dialog', () => {
  test('keeps the focus inside, closes with Escape and gives the focus back', async ({ page }) => {
    await openStory(page, 'components-dialog--default');
    const trigger = page.getByRole('button', { name: 'Invite member' });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Invite member' });
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeFocused();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      // Between the last and first element, the browser itself has the focus.
      const outside = await page.evaluate(
        () =>
          document.activeElement !== document.body && !document.activeElement?.closest('dialog'),
      );
      expect(outside).toBe(false);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(dialog).toBeVisible();
  });

  test('closes with a click next to it, but not after selecting text', async ({ page }) => {
    await openStory(page, 'components-dialog--default');
    await page.getByRole('button', { name: 'Invite member' }).click();
    const dialog = page.getByRole('dialog');
    const box = (await dialog.boundingBox())!;
    await page.mouse.move(box.x + 60, box.y + 40);
    await page.mouse.down();
    await page.mouse.move(10, 10);
    await page.mouse.up();
    await expect(dialog).toBeVisible();
    await page.mouse.click(10, 10);
    await expect(dialog).toBeHidden();
  });

  test('an alert only closes with a decision or Escape', async ({ page }) => {
    await openStory(page, 'components-dialog--alert');
    await page.getByRole('button', { name: 'Delete project' }).click();
    const dialog = page.getByRole('alertdialog');
    await expect(page.getByRole('button', { name: 'Keep project' })).toBeFocused();
    await page.mouse.click(10, 10);
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('only the content scrolls, also on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 600 });
    await openStory(page, 'components-dialog--long-content-open');
    await expect(page.getByRole('button', { name: 'Accept' })).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('heading', { name: 'Terms' })).toBeInViewport({ ratio: 1 });
    const box = (await page.getByRole('dialog').boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(8);
    expect(box.x + box.width).toBeLessThanOrEqual(352);
    expect(box.height).toBeLessThanOrEqual(600);
  });
});

test.describe('menu', () => {
  for (const dir of ['ltr', 'rtl']) {
    test(`opens at the start of its button, ${dir}`, async ({ page }) => {
      await openStory(page, 'components-menu--default', { dir });
      const trigger = page.getByRole('button', { name: 'Actions' });
      await trigger.click();
      const menu = page.getByRole('menu');
      await expect(menu).toBeVisible();
      await expect
        .poll(async () => {
          const [a, b] = [(await trigger.boundingBox())!, (await menu.boundingBox())!];
          const start = dir === 'ltr' ? b.x - a.x : a.x + a.width - (b.x + b.width);
          return [Math.round(Math.abs(start)), Math.round(b.y - a.y - a.height)];
        })
        .toEqual([0, 6]);
    });
  }

  test('works with pointer and keyboard and gives the focus back', async ({ page }) => {
    await openStory(page, 'components-menu--default');
    const trigger = page.getByRole('button', { name: 'Actions' });
    await trigger.click();
    await page.getByRole('menuitem', { name: 'Duplicate' }).hover();
    await expect(page.getByRole('menuitem', { name: 'Duplicate' })).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('menuitem', { name: 'Send reminder' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('menu')).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await trigger.click();
    await expect(page.getByRole('menu')).toBeHidden();
    await trigger.click();
    await page.mouse.click(900, 600);
    await expect(page.getByRole('menu')).toBeHidden();
  });
});

test.describe('tooltip', () => {
  test('appears on hover and keyboard focus, and can be hovered itself', async ({ page }) => {
    await openStory(page, 'components-tooltip--default');
    const button = page.getByRole('button', { name: 'New invoice' });
    const tooltip = page.getByRole('tooltip');
    await expect(tooltip).toBeHidden();
    await button.hover();
    await expect(tooltip).toBeVisible();
    await tooltip.hover();
    await page.waitForTimeout(300);
    await expect(tooltip).toBeVisible();
    await page.mouse.move(900, 600);
    await expect(tooltip).toBeHidden();
    await page.keyboard.press('Tab');
    await expect(tooltip).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(tooltip).toBeHidden();
  });

  test('shows on the requested side and mirrors from right to left', async ({ page }) => {
    for (const dir of ['ltr', 'rtl']) {
      await openStory(page, 'components-tooltip--positioning', { dir });
      const button = page.getByRole('button', { name: 'after' });
      await button.hover();
      const tooltip = page.getByRole('tooltip');
      await expect(tooltip).toBeVisible();
      const [a, b] = [(await button.boundingBox())!, (await tooltip.boundingBox())!];
      expect(b.x > a.x, dir).toBe(dir === 'ltr');
    }
  });

  test('works together with a menu on one button', async ({ page }) => {
    await openStory(page, 'components-menu--icon-button');
    const button = page.getByRole('button', { name: 'More actions' });
    await button.hover();
    await expect(page.getByText('More actions')).toBeVisible();
    await button.click();
    await expect(page.getByText('More actions')).toBeHidden();
    await expect(page.getByRole('menu', { name: 'More actions' })).toBeVisible();
  });
});
