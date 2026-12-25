import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';
import { AlpzenProvider } from '../../provider/index.js';
import { Button, buttonClassNames } from './index.js';

it('renders a button that does not submit forms by default', async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Save</Button>);
  const button = screen.getByRole('button', { name: 'Save' });
  expect(button).toHaveAttribute('type', 'button');
  await userEvent.click(button);
  expect(onClick).toHaveBeenCalledTimes(1);
});

it('forwards the ref and lets the consumer className win', () => {
  const ref = createRef<HTMLButtonElement>();
  render(
    <Button ref={ref} className="custom">
      Save
    </Button>,
  );
  expect(ref.current).toHaveClass(buttonClassNames.root, 'custom');
});

it('renders the icon slot before or after the text', () => {
  const { rerender } = render(<Button icon={<svg />}>Save</Button>);
  const button = screen.getByRole('button');
  expect(button.firstElementChild).toHaveClass(buttonClassNames.icon);
  expect(button.firstElementChild).toHaveAttribute('aria-hidden', 'true');

  rerender(
    <Button icon={{ children: <svg />, title: 'x' }} iconPosition="after">
      Save
    </Button>,
  );
  expect(button.firstChild).toHaveTextContent('Save');
  expect(button.lastElementChild).toHaveAttribute('title', 'x');
});

it('is not clickable or focusable when disabled', async () => {
  const onClick = vi.fn();
  render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  );
  await userEvent.click(screen.getByRole('button'));
  await userEvent.tab();
  expect(onClick).not.toHaveBeenCalled();
  expect(screen.getByRole('button')).toBeDisabled();
  expect(document.body).toHaveFocus();
});

it('stays focusable but inert with disabledFocusable', async () => {
  const onClick = vi.fn();
  const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <Button type="submit" disabledFocusable onClick={onClick}>
        Save
      </Button>
    </form>,
  );
  await userEvent.tab();
  expect(screen.getByRole('button')).toHaveFocus();
  await userEvent.keyboard('{Enter} ');
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true');
});

it('renders a link with as="a" and makes it inert when disabled', () => {
  const { rerender } = render(
    <Button as="a" href="/docs">
      Docs
    </Button>,
  );
  expect(screen.getByRole('link')).toHaveAttribute('href', '/docs');
  expect(screen.getByRole('link')).not.toHaveAttribute('type');

  rerender(
    <Button as="a" href="/docs" disabled>
      Docs
    </Button>,
  );
  expect(screen.getByRole('link')).not.toHaveAttribute('href');
  expect(screen.getByRole('link')).toHaveAttribute('aria-disabled', 'true');
});

it('has no axe violations', async () => {
  const { container } = render(
    <AlpzenProvider>
      <Button appearance="primary">Save</Button>
      <Button icon={<svg />} aria-label="Add" />
      <Button as="a" href="/docs">
        Docs
      </Button>
      <Button as="a" href="/docs" disabled>
        Disabled
      </Button>
    </AlpzenProvider>,
  );
  // jsdom has no layout, so colors are covered by theme.test.ts instead.
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(violations).toEqual([]);
});
