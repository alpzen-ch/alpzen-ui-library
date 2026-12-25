import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef, useState } from 'react';
import { expect, it, vi } from 'vitest';
import { Checkbox, checkboxClassNames } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

it('passes className to the root, and ref and other props to the input', async () => {
  const ref = createRef<HTMLInputElement>();
  const { container } = render(
    <Checkbox ref={ref} label="Emails" name="emails" className="custom" />,
  );
  expect(ref.current).toBe(screen.getByRole('checkbox', { name: 'Emails' }));
  expect(ref.current).toHaveAttribute('name', 'emails');
  expect(container.firstElementChild).toHaveClass(checkboxClassNames.root, 'custom');
  await expectNoViolations(container);
});

it('works uncontrolled with label and keyboard', async () => {
  const onChange = vi.fn();
  render(<Checkbox label="Emails" defaultChecked onChange={onChange} />);
  await userEvent.click(screen.getByText('Emails'));
  expect(screen.getByRole('checkbox')).not.toBeChecked();
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), { checked: false });
  await userEvent.keyboard(' ');
  expect(screen.getByRole('checkbox')).toBeChecked();
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), { checked: true });
});

it('works controlled', async () => {
  const Controlled = () => {
    const [checked, setChecked] = useState(false);
    return (
      <>
        <Checkbox label="Own" checked={checked} onChange={(_, data) => setChecked(data.checked)} />
        <Checkbox label="Fixed" checked={false} />
      </>
    );
  };
  render(<Controlled />);
  await userEvent.click(screen.getByRole('checkbox', { name: 'Own' }));
  await userEvent.click(screen.getByRole('checkbox', { name: 'Fixed' }));
  expect(screen.getByRole('checkbox', { name: 'Own' })).toBeChecked();
  expect(screen.getByRole('checkbox', { name: 'Fixed' })).not.toBeChecked();
});

it('does not react when disabled', async () => {
  const onChange = vi.fn();
  render(<Checkbox label="Emails" disabled onChange={onChange} />);
  await userEvent.click(screen.getByText('Emails'));
  expect(onChange).not.toHaveBeenCalled();
});

it('supports the mixed state, which only the parent ends when controlled', async () => {
  const onChange = vi.fn();
  const { rerender } = render(<Checkbox label="All" checked="mixed" onChange={onChange} />);
  const checkbox = screen.getByRole('checkbox');
  expect(checkbox).toBePartiallyChecked();
  await userEvent.click(checkbox);
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), { checked: true });
  expect(checkbox).toBePartiallyChecked();
  rerender(<Checkbox label="All" checked onChange={onChange} />);
  expect(checkbox).not.toBePartiallyChecked();
  expect(checkbox).toBeChecked();
});

it('starts mixed and ends it on click when uncontrolled', async () => {
  render(<Checkbox label="All" defaultChecked="mixed" />);
  expect(screen.getByRole('checkbox')).toBePartiallyChecked();
  await userEvent.click(screen.getByRole('checkbox'));
  expect(screen.getByRole('checkbox')).not.toBePartiallyChecked();
  expect(screen.getByRole('checkbox')).toBeChecked();
});
