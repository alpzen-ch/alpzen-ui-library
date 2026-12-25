import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';
import { Select, selectClassNames } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

it('passes className to the root, and ref and other props to the control', async () => {
  const ref = createRef<HTMLSelectElement>();
  const { container } = render(
    <Select aria-label="Notes" ref={ref} name="notes" className="custom" aria-invalid>
      <option value="A">Alpha</option>
      <option value="B">Beta</option>
    </Select>,
  );
  expect(ref.current).toBe(screen.getByRole('combobox', { name: 'Notes' }));
  expect(ref.current).toHaveAttribute('name', 'notes');
  expect(container.firstElementChild).toHaveClass(selectClassNames.root, 'custom');
  await expectNoViolations(container);
});

it('works uncontrolled and reports the value', async () => {
  const onChange = vi.fn();
  render(
    <Select aria-label="Notes" defaultValue="A" onChange={onChange}>
      <option value="A">Alpha</option>
      <option value="B">Beta</option>
    </Select>,
  );
  await userEvent.selectOptions(screen.getByRole('combobox'), 'Beta');
  expect(screen.getByRole('combobox')).toHaveValue('B');
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), { value: 'B' });
});

it('keeps a controlled value', async () => {
  const onChange = vi.fn();
  render(
    <Select aria-label="Notes" value="A" onChange={onChange}>
      <option value="A">Alpha</option>
      <option value="B">Beta</option>
    </Select>,
  );
  await userEvent.selectOptions(screen.getByRole('combobox'), 'Beta');
  expect(onChange).toHaveBeenCalledOnce();
  expect(screen.getByRole('combobox')).toHaveValue('A');
});
