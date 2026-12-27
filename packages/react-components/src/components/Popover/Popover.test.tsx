import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { expect, it, vi } from 'vitest';
import { Button, Input } from '../../index.js';
import { Popover, PopoverSurface, PopoverTrigger } from './index.js';
import type { PopoverProps } from './index.js';

const Example = (props: Omit<PopoverProps, 'children'>) => (
  <>
    <Popover {...props}>
      <PopoverTrigger>
        <Button>Filter</Button>
      </PopoverTrigger>
      <PopoverSurface>
        <Input aria-label="Customer" />
        <Button>Apply</Button>
      </PopoverSurface>
    </Popover>
    <Button>Next</Button>
  </>
);

it('opens from its trigger, takes the focus and gives it back with Escape', async () => {
  const onOpenChange = vi.fn();
  const { container } = render(<Example onOpenChange={onOpenChange} />);
  const trigger = screen.getByRole('button', { name: 'Filter' });
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(trigger);
  expect(screen.getByRole('dialog', { name: 'Filter' })).toBeInTheDocument();
  expect(trigger).toHaveAttribute('aria-controls', screen.getByRole('dialog').id);
  expect(screen.getByRole('textbox')).toHaveFocus();
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);

  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
  expect(onOpenChange.mock.calls.map(([, data]) => data)).toEqual([
    { open: true },
    { open: false },
  ]);
});

it('closes with the trigger, a click elsewhere and when Tab leaves it', async () => {
  render(<Example />);
  const trigger = screen.getByRole('button', { name: 'Filter' });
  await userEvent.click(trigger);
  await userEvent.click(trigger);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await userEvent.click(document.body);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await userEvent.tab();
  expect(screen.getByRole('button', { name: 'Apply' })).toHaveFocus();
  await userEvent.tab();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus();
});

it('can be controlled', async () => {
  const onOpenChange = vi.fn();
  render(<Example open={false} onOpenChange={onOpenChange} />);
  await userEvent.click(screen.getByRole('button', { name: 'Filter' }));
  expect(onOpenChange).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
