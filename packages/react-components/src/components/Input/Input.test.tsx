import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef, useState } from 'react';
import { expect, it, vi } from 'vitest';
import { Input, inputClassNames } from './index.js';

it('passes className and style to the root, and ref and other props to the input', () => {
  const ref = createRef<HTMLInputElement>();
  const { container } = render(
    <Input ref={ref} aria-label="Name" name="name" className="custom" style={{ width: 200 }} />,
  );
  expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Name' }));
  expect(ref.current).toHaveAttribute('name', 'name');
  expect(container.firstElementChild).toHaveClass(inputClassNames.root, 'custom');
  expect(container.firstElementChild).toHaveStyle({ width: '200px' });
});

it('works uncontrolled and reports the value', async () => {
  const onChange = vi.fn();
  render(<Input aria-label="Name" defaultValue="A" onChange={onChange} />);
  await userEvent.type(screen.getByRole('textbox'), 'b');
  expect(screen.getByRole('textbox')).toHaveValue('Ab');
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), { value: 'Ab' });
});

it('works controlled', async () => {
  const Upper = () => {
    const [value, setValue] = useState('');
    return (
      <Input
        aria-label="Code"
        value={value}
        onChange={(_, data) => setValue(data.value.toUpperCase())}
      />
    );
  };
  render(<Upper />);
  await userEvent.type(screen.getByRole('textbox'), 'chf');
  expect(screen.getByRole('textbox')).toHaveValue('CHF');
});

it('has no axe violations with content, error and disabled state', async () => {
  const { container } = render(
    <>
      <label htmlFor="mail">Email</label>
      <Input id="mail" type="email" aria-invalid contentBefore="@" />
      <Input aria-label="Amount" disabled contentAfter="CHF" />
    </>,
  );
  expect(screen.getByRole('textbox', { name: 'Amount' })).toBeDisabled();
  expect(screen.getByText('CHF')).toHaveClass(inputClassNames.contentAfter);
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
});
