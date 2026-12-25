import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';
import { Button, Tooltip } from '../../index.js';
import { Menu, MenuDivider, MenuGroup, MenuItem, MenuPopover, MenuTrigger } from './index.js';
import type { MenuProps } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

const onEdit = vi.fn();
const Example = (props: Omit<MenuProps, 'children'>) => (
  <Menu {...props}>
    <MenuTrigger>
      <Button>Actions</Button>
    </MenuTrigger>
    <MenuPopover>
      <MenuGroup header="Invoice">
        <MenuItem icon={<svg />} onClick={onEdit}>
          Edit
        </MenuItem>
        <MenuItem disabled onClick={onEdit}>
          Export
        </MenuItem>
      </MenuGroup>
      <MenuDivider />
      <MenuItem secondaryContent="Del">Delete</MenuItem>
      <MenuItem persistOnClick>Pin</MenuItem>
    </MenuPopover>
  </Menu>
);
const trigger = () => screen.getByRole('button', { name: 'Actions' });
const item = (name: string) => screen.getByRole('menuitem', { name });

it('opens with a click, names the menu and focuses the first item', async () => {
  const { container } = render(<Example />);
  expect(trigger()).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  await userEvent.click(trigger());
  expect(trigger()).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('menu', { name: 'Actions' })).toBeInTheDocument();
  expect(item('Edit')).toHaveFocus();
  await expectNoViolations(container);
});

it('moves with the keyboard and skips disabled items', async () => {
  render(<Example />);
  trigger().focus();
  await userEvent.keyboard('{ArrowUp}');
  expect(item('Pin')).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  expect(item('Edit')).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  expect(item('Delete Del')).toHaveFocus();
  await userEvent.keyboard('p');
  expect(item('Pin')).toHaveFocus();
  await userEvent.keyboard('{Home}');
  expect(item('Edit')).toHaveFocus();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  expect(trigger()).toHaveFocus();
});

it('runs an action once, closes and gives the focus back', async () => {
  onEdit.mockClear();
  const onOpenChange = vi.fn();
  render(<Example defaultOpen onOpenChange={onOpenChange} />);
  await userEvent.click(item('Export'));
  expect(onEdit).not.toHaveBeenCalled();
  await userEvent.click(item('Pin'));
  expect(screen.getByRole('menu')).toBeInTheDocument();
  await userEvent.click(item('Edit'));
  expect(onEdit).toHaveBeenCalledOnce();
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), { open: false });
  expect(trigger()).toHaveFocus();
});

it('closes with a click outside, but stays open when controlled', async () => {
  const { unmount } = render(<Example defaultOpen />);
  await userEvent.click(document.body);
  expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  unmount();
  render(<Example open />);
  await userEvent.click(document.body);
  expect(screen.getByRole('menu')).toBeInTheDocument();
});

it('keeps ref, id and handlers of the trigger, also inside a tooltip', async () => {
  const ref = createRef<HTMLButtonElement>();
  const onClick = vi.fn();
  render(
    <Menu>
      <MenuTrigger>
        <Tooltip content="More" relationship="label">
          <Button ref={ref} id="own" onClick={onClick} />
        </Tooltip>
      </MenuTrigger>
      <MenuPopover>
        <MenuItem>Rename</MenuItem>
      </MenuPopover>
    </Menu>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'More' }));
  expect(ref.current).toHaveAttribute('id', 'own');
  expect(onClick).toHaveBeenCalledOnce();
  expect(screen.getByRole('menu', { name: 'More' })).toBeInTheDocument();
});
