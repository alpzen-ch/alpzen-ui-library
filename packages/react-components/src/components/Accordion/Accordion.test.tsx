import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { expect, it, vi } from 'vitest';
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel } from './index.js';
import type { AccordionProps } from './index.js';

const Example = (props: AccordionProps) => (
  <Accordion {...props}>
    {['a', 'b', 'c'].map((value) => (
      <AccordionItem key={value} value={value} disabled={value === 'c'}>
        <AccordionHeader as="h2">{value}</AccordionHeader>
        <AccordionPanel>Panel {value}</AccordionPanel>
      </AccordionItem>
    ))}
  </Accordion>
);
const header = (name: string) => screen.getByRole('button', { name });
const openItems = () =>
  ['a', 'b', 'c'].filter((name) => header(name).getAttribute('aria-expanded') === 'true');

it('opens one item at a time and keeps the last one open', async () => {
  const onToggle = vi.fn();
  render(<Example defaultOpenItems="a" onToggle={onToggle} />);
  expect(header('a')).toHaveAttribute('aria-disabled', 'true');
  await userEvent.click(header('a'));
  expect(openItems()).toEqual(['a']);
  expect(onToggle).not.toHaveBeenCalled();

  await userEvent.click(header('b'));
  expect(openItems()).toEqual(['b']);
  expect(onToggle).toHaveBeenCalledExactlyOnceWith(expect.anything(), {
    value: 'b',
    openItems: ['b'],
  });
});

it('supports multiple and collapsible with the keyboard', async () => {
  render(<Example multiple collapsible />);
  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  await userEvent.tab();
  await userEvent.keyboard(' ');
  expect(openItems()).toEqual(['a', 'b']);
  await userEvent.click(header('a'));
  await userEvent.click(header('b'));
  expect(openItems()).toEqual([]);
});

it('follows the controlled value and ignores disabled items', async () => {
  render(<Example openItems={['a']} />);
  await userEvent.click(header('b'));
  await userEvent.click(header('c'));
  expect(openItems()).toEqual(['a']);
  expect(header('c')).toBeDisabled();
});

it('hides closed panels and has no axe violations', async () => {
  const { container } = render(<Example defaultOpenItems="a" />);
  expect(screen.getByText('Panel a')).toBeVisible();
  expect(screen.getByText('Panel b')).not.toBeVisible();
  expect(header('a')).toHaveAttribute('aria-controls', screen.getByRole('group', { name: 'a' }).id);
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
});
