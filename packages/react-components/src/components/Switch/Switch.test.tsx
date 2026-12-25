import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef, useState } from 'react';
import { expect, it, vi } from 'vitest';
import { Switch, switchClassNames } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

it('passes className to the root, and ref and other props to the input', async () => {
  const ref = createRef<HTMLInputElement>();
  const { container } = render(
    <Switch ref={ref} label="Emails" name="emails" className="custom" />,
  );
  expect(ref.current).toBe(screen.getByRole('switch', { name: 'Emails' }));
  expect(ref.current).toHaveAttribute('name', 'emails');
  expect(container.firstElementChild).toHaveClass(switchClassNames.root, 'custom');
  await expectNoViolations(container);
});

it('works uncontrolled with label and keyboard', async () => {
  const onChange = vi.fn();
  render(<Switch label="Emails" defaultChecked onChange={onChange} />);
  await userEvent.click(screen.getByText('Emails'));
  expect(screen.getByRole('switch')).not.toBeChecked();
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), { checked: false });
  await userEvent.keyboard(' ');
  expect(screen.getByRole('switch')).toBeChecked();
  expect(onChange).toHaveBeenLastCalledWith(expect.anything(), { checked: true });
});

it('works controlled', async () => {
  const Controlled = () => {
    const [checked, setChecked] = useState(false);
    return (
      <>
        <Switch label="Own" checked={checked} onChange={(_, data) => setChecked(data.checked)} />
        <Switch label="Fixed" checked={false} />
      </>
    );
  };
  render(<Controlled />);
  await userEvent.click(screen.getByRole('switch', { name: 'Own' }));
  await userEvent.click(screen.getByRole('switch', { name: 'Fixed' }));
  expect(screen.getByRole('switch', { name: 'Own' })).toBeChecked();
  expect(screen.getByRole('switch', { name: 'Fixed' })).not.toBeChecked();
});

it('does not react when disabled', async () => {
  const onChange = vi.fn();
  render(<Switch label="Emails" disabled onChange={onChange} />);
  await userEvent.click(screen.getByText('Emails'));
  expect(onChange).not.toHaveBeenCalled();
});
