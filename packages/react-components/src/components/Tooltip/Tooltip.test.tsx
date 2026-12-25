import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { expect, it, vi } from 'vitest';
import { Button } from '../../index.js';
import { Tooltip } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

it('labels or describes its trigger while it is hidden', async () => {
  const { container } = render(
    <>
      <Tooltip content="Close" relationship="label">
        <Button />
      </Tooltip>
      <Tooltip content="Cannot be undone" relationship="description">
        <Button>Delete</Button>
      </Tooltip>
    </>,
  );
  expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Delete' })).toHaveAccessibleDescription(
    'Cannot be undone',
  );
  await expectNoViolations(container);
});

it('appears on hover after a delay and disappears with Escape', async () => {
  const onVisibleChange = vi.fn();
  render(
    <Tooltip
      content="Help"
      relationship="inaccessible"
      showDelay={300}
      hideDelay={20}
      onVisibleChange={onVisibleChange}
    >
      <Button>Save</Button>
    </Tooltip>,
  );
  await userEvent.hover(screen.getByRole('button'));
  expect(screen.queryByText('Help')).not.toBeInTheDocument();
  expect(await screen.findByText('Help')).toBeInTheDocument();
  await userEvent.keyboard('{Escape}');
  expect(screen.queryByText('Help')).not.toBeInTheDocument();
  expect(onVisibleChange.mock.calls.map(([, data]) => data)).toEqual([
    { visible: true },
    { visible: false },
  ]);
});

it('keeps the handlers of the trigger', async () => {
  const onPointerEnter = vi.fn();
  render(
    <Tooltip content="Help" relationship="description">
      <Button onPointerEnter={onPointerEnter}>Save</Button>
    </Tooltip>,
  );
  await userEvent.hover(screen.getByRole('button'));
  expect(onPointerEnter).toHaveBeenCalledOnce();
});
