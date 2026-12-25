import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it, vi } from 'vitest';
import { Textarea, textareaClassNames } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

it('passes className to the root, and ref and other props to the control', async () => {
  const ref = createRef<HTMLTextAreaElement>();
  const { container } = render(
    <Textarea aria-label="Notes" ref={ref} name="notes" className="custom" aria-invalid />,
  );
  expect(ref.current).toBe(screen.getByRole('textbox', { name: 'Notes' }));
  expect(ref.current).toHaveAttribute('name', 'notes');
  expect(container.firstElementChild).toHaveClass(textareaClassNames.root, 'custom');
  await expectNoViolations(container);
});

it('works uncontrolled and reports the value', async () => {
  const onChange = vi.fn();
  render(<Textarea aria-label="Notes" defaultValue="A" onChange={onChange} />);
  await userEvent.type(screen.getByRole('textbox'), 'b');
  expect(screen.getByRole('textbox')).toHaveValue('Ab');
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), { value: 'Ab' });
});

it('keeps a controlled value', async () => {
  const onChange = vi.fn();
  render(<Textarea aria-label="Notes" value="A" onChange={onChange} />);
  await userEvent.type(screen.getByRole('textbox'), 'b');
  expect(onChange).toHaveBeenCalledOnce();
  expect(screen.getByRole('textbox')).toHaveValue('A');
});
