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

test('a form in a dialog has the full width, and only its content scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 500 });
  await openStory(page, 'components-dialog--form-open');
  const dialog = page.getByRole('dialog');
  const outer = (await dialog.boundingBox())!;
  const inner = (await dialog.locator('.alp-DialogBody').boundingBox())!;
  expect(outer.width - inner.width).toBeLessThanOrEqual(2);
  await expect(page.getByRole('button', { name: 'Create' })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole('heading', { name: 'New customer' })).toBeInViewport({ ratio: 1 });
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

test.describe('toast', () => {
  test('appears at every position inside the window, also from right to left', async ({ page }) => {
    for (const dir of ['ltr', 'rtl']) {
      await openStory(page, 'components-toast--position', { dir });
      for (const position of ['top-start', 'top', 'top-end', 'bottom-start', 'bottom']) {
        await page.getByRole('button', { name: position, exact: true }).click();
        const toast = page.locator('.alp-Toast').filter({ hasText: `Shown at ${position}` });
        await expect(toast).toBeVisible();
        const [side, align] = position.split('-');
        await expect
          .poll(async () => {
            const box = (await toast.boundingBox())!;
            const gaps = { left: box.x, right: 1200 - box.x - box.width };
            const start = dir === 'ltr' ? gaps.left : gaps.right;
            const end = dir === 'ltr' ? gaps.right : gaps.left;
            return {
              edge: Math.round(side === 'top' ? box.y : 760 - box.y - box.height),
              align: Math.round(align === 'start' ? start : align === 'end' ? end : start - end),
            };
          })
          .toEqual({ edge: 16, align: align ? 16 : 0 });
        await toast.getByRole('button', { name: 'Dismiss' }).click();
        await expect(toast).toBeHidden();
      }
    }
  });

  test('replaces the progress with the result and stays under the pointer', async ({ page }) => {
    await openStory(page, 'components-toast--default');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Saving changes')).toBeVisible();
    const saved = page.getByText('Changes saved');
    await expect(saved).toBeVisible();
    await expect(page.locator('.alp-Toast')).toHaveCount(1);
    await saved.hover();
    await page.waitForTimeout(5500);
    await expect(saved).toBeVisible();
    await page.mouse.move(10, 300);
    await expect(saved).toBeHidden({ timeout: 7000 });
  });

  test('its action works and dismisses it', async ({ page }) => {
    await openStory(page, 'components-toast--default');
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(page.getByText('Invoice deleted')).toBeHidden();
    await expect(page.getByText('Invoice restored')).toBeVisible();
  });

  test('can be used above a dialog and stays when the dialog closes', async ({ page }) => {
    await openStory(page, 'components-toast--with-dialog');
    await page.getByRole('button', { name: 'Share project' }).click();
    const dialog = page.getByRole('dialog');
    const copy = page.getByRole('button', { name: 'Copy link' });
    await copy.click();
    await page.getByRole('button', { name: 'Dismiss' }).click();
    await expect(page.getByText('Link copied')).toBeHidden();
    await expect(dialog).toBeVisible();

    await copy.click();
    await page.getByRole('button', { name: 'Dismiss' }).focus();
    await page.keyboard.press('Escape');
    await expect(page.getByText('Link copied')).toBeHidden();
    await expect(dialog).toBeVisible();

    await copy.click();
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByText('Link copied')).toBeVisible();
    await page.getByRole('button', { name: 'Dismiss' }).click();
    await expect(page.getByText('Link copied')).toBeHidden();
  });

  test('fits on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 600 });
    await openStory(page, 'components-toast--default');
    await page.getByRole('button', { name: 'Fail' }).click();
    const box = (await page.locator('.alp-Toast').boundingBox())!;
    expect(box.x).toBe(16);
    expect(box.width).toBe(288);
  });
});

test.describe('popover', () => {
  for (const dir of ['ltr', 'rtl']) {
    test(`opens at its trigger and closes when the keyboard leaves, ${dir}`, async ({ page }) => {
      await openStory(page, 'components-popover--default', { dir });
      const trigger = page.getByRole('button', { name: 'Filter' });
      await trigger.click();
      const surface = page.getByRole('dialog', { name: 'Filter' });
      await expect(page.getByRole('textbox', { name: 'Customer' })).toBeFocused();
      await expect
        .poll(async () => {
          const [a, b] = [(await trigger.boundingBox())!, (await surface.boundingBox())!];
          const start = dir === 'ltr' ? b.x - a.x : a.x + a.width - (b.x + b.width);
          return [Math.round(Math.abs(start)), Math.round(b.y - a.y - a.height)];
        })
        .toEqual([0, 6]);

      await page.keyboard.press('Escape');
      await expect(surface).toBeHidden();
      await expect(trigger).toBeFocused();

      await trigger.click();
      await page.getByRole('button', { name: 'Apply' }).focus();
      await page.getByRole('button', { name: 'Export' }).focus();
      await expect(surface).toBeHidden();
      await expect(page.getByRole('button', { name: 'Export' })).toBeFocused();
    });
  }

  test('stays open while it is used and closes with a click elsewhere', async ({ page }) => {
    await openStory(page, 'components-popover--default');
    await page.getByRole('button', { name: 'Filter' }).click();
    const surface = page.getByRole('dialog');
    await page.getByText('Only open invoices').click();
    await expect(page.getByRole('checkbox')).toBeChecked();
    await expect(surface).toBeVisible();
    await page.mouse.click(900, 600);
    await expect(surface).toBeHidden();
  });
});
