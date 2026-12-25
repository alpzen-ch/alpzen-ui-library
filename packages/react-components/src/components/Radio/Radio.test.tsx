import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef, useState } from 'react';
import { expect, it, vi } from 'vitest';
import { Radio, RadioGroup, radioClassNames, radioGroupClassNames } from './index.js';
import type { RadioGroupProps } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

const Plans = (props: RadioGroupProps) => (
  <RadioGroup aria-label="Plan" {...props}>
    <Radio value="starter" label="Starter" />
    <Radio value="team" label="Team" />
    <Radio value="business" label="Business" disabled />
  </RadioGroup>
);
const radio = (name: string) => screen.getByRole('radio', { name });

it('passes className and ref to the elements', async () => {
  const group = createRef<HTMLDivElement>();
  const input = createRef<HTMLInputElement>();
  const { container } = render(
    <RadioGroup ref={group} aria-label="Plan" className="group">
      <Radio ref={input} value="a" label="A" className="option" />
    </RadioGroup>,
  );
  expect(group.current).toBe(screen.getByRole('radiogroup', { name: 'Plan' }));
  expect(group.current).toHaveClass(radioGroupClassNames.root, 'group');
  expect(input.current).toBe(radio('A'));
  expect(input.current?.parentElement).toHaveClass(radioClassNames.root, 'option');
  await expectNoViolations(container);
});

it('works uncontrolled, also with arrow keys', async () => {
  const onChange = vi.fn();
  render(<Plans defaultValue="starter" onChange={onChange} />);
  expect(radio('Starter')).toBeChecked();
  await userEvent.tab();
  expect(radio('Starter')).toHaveFocus();
  await userEvent.keyboard('{ArrowDown}');
  expect(radio('Team')).toBeChecked();
  expect(radio('Starter')).not.toBeChecked();
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expect.anything(), { value: 'team' });
});

it('works controlled', async () => {
  const Controlled = () => {
    const [value, setValue] = useState('starter');
    return <Plans value={value} onChange={(_, data) => setValue(data.value)} />;
  };
  render(
    <>
      <Controlled />
      <RadioGroup aria-label="Fixed" value="x">
        <Radio value="x" label="X" />
        <Radio value="y" label="Y" />
      </RadioGroup>
    </>,
  );
  await userEvent.click(radio('Team'));
  expect(radio('Team')).toBeChecked();
  await userEvent.click(radio('Y'));
  expect(radio('X')).toBeChecked();
});

it('disables single options or the whole group', () => {
  const { rerender } = render(<Plans />);
  expect(radio('Business')).toBeDisabled();
  expect(radio('Team')).toBeEnabled();
  rerender(<Plans disabled />);
  expect(radio('Team')).toBeDisabled();
});

it('submits and resets with a form', async () => {
  render(
    <form aria-label="Form">
      <Plans name="plan" defaultValue="starter" />
      <button type="reset">Reset</button>
    </form>,
  );
  const form = screen.getByRole<HTMLFormElement>('form');
  await userEvent.click(radio('Team'));
  expect(new FormData(form).get('plan')).toBe('team');
  await userEvent.click(screen.getByRole('button'));
  expect(new FormData(form).get('plan')).toBe('starter');
});
