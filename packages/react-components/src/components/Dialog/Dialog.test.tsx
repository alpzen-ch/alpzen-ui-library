import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';
import { Button, Input } from '../../index.js';
import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  dialogSurfaceClassNames,
  DialogTitle,
  DialogTrigger,
} from './index.js';
import type { DialogProps } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

const surface = createRef<HTMLDialogElement>();
const Example = (props: Omit<DialogProps, 'children'>) => (
  <Dialog {...props}>
    <DialogTrigger>
      <Button>Open</Button>
    </DialogTrigger>
    <DialogSurface ref={surface} className="custom">
      <DialogBody>
        <DialogTitle
          action={
            <DialogTrigger>
              <Button aria-label="Close" />
            </DialogTrigger>
          }
        >
          Rename
        </DialogTitle>
        <DialogContent>
          <Input aria-label="Name" />
        </DialogContent>
        <DialogActions>
          <Button>Save</Button>
        </DialogActions>
      </DialogBody>
    </DialogSurface>
  </Dialog>
);

it('opens and closes with triggers and focuses the first field', async () => {
  const onOpenChange = vi.fn();
  const { container } = render(<Example onOpenChange={onOpenChange} />);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Open' }));
  expect(screen.getByRole('dialog', { name: 'Rename' })).toBe(surface.current);
  expect(surface.current).toHaveClass(dialogSurfaceClassNames.root, 'custom');
  expect(screen.getByRole('textbox')).toHaveFocus();
  await expectNoViolations(container);
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(onOpenChange.mock.calls.map(([, data]) => data)).toEqual([
    { open: true },
    { open: false },
  ]);
});

it('stays open when controlled', async () => {
  render(<Example open />);
  await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});

it('describes an alert with its content', () => {
  render(
    <Dialog modalType="alert" defaultOpen>
      <DialogSurface>
        <DialogTitle>Delete?</DialogTitle>
        <DialogContent>Cannot be undone</DialogContent>
      </DialogSurface>
    </Dialog>,
  );
  expect(screen.getByRole('alertdialog', { name: 'Delete?' })).toHaveAccessibleDescription(
    'Cannot be undone',
  );
});
