import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { expect, it, vi } from 'vitest';
import { AlpzenProvider } from '../../provider/index.js';
import { Tab, TabList } from './index.js';
import type { TabListProps } from './index.js';

const Example = (props: TabListProps) => (
  <TabList aria-label="Views" defaultSelectedValue="a" {...props}>
    <Tab value="a">A</Tab>
    <Tab value="b">B</Tab>
    <Tab value="c" disabled>
      C
    </Tab>
  </TabList>
);
const tab = (name: string) => screen.getByRole('tab', { name });

it('selects a tab by click and reports it once', async () => {
  const onTabSelect = vi.fn();
  render(<Example onTabSelect={onTabSelect} />);
  expect(tab('A')).toHaveAttribute('aria-selected', 'true');
  await userEvent.click(tab('B'));
  await userEvent.click(tab('B'));
  expect(tab('B')).toHaveAttribute('aria-selected', 'true');
  expect(tab('A')).toHaveAttribute('aria-selected', 'false');
  expect(onTabSelect).toHaveBeenCalledExactlyOnceWith(expect.anything(), { value: 'b' });
});

it('follows the controlled value', async () => {
  render(<Example selectedValue="a" />);
  await userEvent.click(tab('B'));
  expect(tab('A')).toHaveAttribute('aria-selected', 'true');
});

it('does not select disabled tabs', async () => {
  render(<Example />);
  await userEvent.click(tab('C'));
  expect(tab('C')).toHaveAttribute('aria-disabled', 'true');
  expect(tab('A')).toHaveAttribute('aria-selected', 'true');
});

it('moves the focus with the keyboard and selects with Enter', async () => {
  render(<Example />);
  await userEvent.tab();
  expect(tab('A')).toHaveFocus();
  await userEvent.keyboard('{ArrowRight}');
  expect(tab('B')).toHaveFocus();
  expect(tab('B')).toHaveAttribute('aria-selected', 'false');
  await userEvent.keyboard('{Enter}');
  expect(tab('B')).toHaveAttribute('aria-selected', 'true');
  await userEvent.keyboard('{End}');
  expect(tab('C')).toHaveFocus();
  await userEvent.keyboard('{ArrowRight}');
  expect(tab('A')).toHaveFocus();
  await userEvent.keyboard('{ArrowLeft}');
  expect(tab('C')).toHaveFocus();
  await userEvent.tab();
  expect(document.body).toHaveFocus();
});

it('mirrors the arrow keys in RTL and can select on focus', async () => {
  render(
    <AlpzenProvider dir="rtl">
      <Example selectTabOnFocus />
    </AlpzenProvider>,
  );
  await userEvent.tab();
  await userEvent.keyboard('{ArrowLeft}');
  expect(tab('B')).toHaveAttribute('aria-selected', 'true');
});

it('has no axe violations', async () => {
  const { container } = render(<Example appearance="segmented" />);
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
});
