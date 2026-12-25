import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { Checkbox, Input, Radio, RadioGroup, Select, Switch, Textarea } from '../../index.js';
import { Field, fieldClassNames } from './index.js';

const expectNoViolations = async (container: Element) => {
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
};

it('passes ref, className and native props to the root', () => {
  const ref = createRef<HTMLDivElement>();
  render(<Field ref={ref} className="custom" data-testid="field" />);
  expect(ref.current).toBe(screen.getByTestId('field'));
  expect(ref.current).toHaveClass(fieldClassNames.root, 'custom');
});

it('connects label, hint, message and required state with the control', async () => {
  const { container } = render(
    <Field label="Email" hint="For invoices" validationMessage="Not valid" required>
      <Input aria-describedby="more" />
    </Field>,
  );
  const input = screen.getByRole('textbox', { name: 'Email' });
  expect(input).toBeRequired();
  expect(input).toBeInvalid();
  expect(input.getAttribute('aria-describedby')).toMatch(/^more /);
  expect(input).toHaveAccessibleDescription('Not valid For invoices');
  expect(screen.getByRole('alert')).toHaveTextContent('Not valid');
  await userEvent.click(screen.getByText('Email'));
  expect(input).toHaveFocus();
  await expectNoViolations(container);
});

it('works with every native control', async () => {
  const { container } = render(
    <>
      <Field label="Notes">
        <Textarea />
      </Field>
      <Field label="Currency">
        <Select>
          <option>CHF</option>
        </Select>
      </Field>
      <Field label="Terms">
        <Checkbox label="I agree" />
      </Field>
      <Field label="Emails">
        <Switch />
      </Field>
    </>,
  );
  expect(screen.getByRole('textbox', { name: 'Notes' })).toBeInTheDocument();
  expect(screen.getByRole('combobox', { name: 'Currency' })).toBeInTheDocument();
  expect(screen.getByRole('checkbox', { name: 'Terms I agree' })).toBeInTheDocument();
  expect(screen.getByRole('switch', { name: 'Emails' })).toBeInTheDocument();
  await expectNoViolations(container);
});

it('describes a radio group, but not its options', async () => {
  const { container } = render(
    <Field label="Plan" hint="Change it any time" validationMessage="Select a plan" required>
      <RadioGroup>
        <Radio value="a" label="Starter" />
        <Radio value="b" label="Team" />
      </RadioGroup>
    </Field>,
  );
  const group = screen.getByRole('radiogroup', { name: 'Plan' });
  expect(group).toHaveAccessibleDescription('Select a plan Change it any time');
  expect(group).toHaveAttribute('aria-required', 'true');
  expect(group).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByRole('radio', { name: 'Starter' })).not.toHaveAccessibleDescription();
  await expectNoViolations(container);
});

it('keeps the id of the control', () => {
  render(
    <Field label="Name">
      <Input id="own" />
    </Field>,
  );
  expect(screen.getByLabelText('Name')).toHaveAttribute('id', 'own');
});

it('only marks the control as invalid with an error', () => {
  render(
    <Field label="Name" validationState="success" validationMessage="Available">
      <Input />
    </Field>,
  );
  expect(screen.getByRole('textbox')).toBeValid();
  expect(screen.getByRole('textbox')).toHaveAccessibleDescription('Available');
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('connects other controls with a function', () => {
  render(
    <Field label="Date" validationMessage="Required">
      {(props) => <input type="date" {...props} />}
    </Field>,
  );
  expect(screen.getByLabelText('Date')).toBeInvalid();
  expect(screen.getByLabelText('Date')).toHaveAccessibleDescription('Required');
});
