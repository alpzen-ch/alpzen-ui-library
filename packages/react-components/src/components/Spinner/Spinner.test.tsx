import { render, screen } from '@testing-library/react';
import axe from 'axe-core';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { Button } from '../../index.js';
import { Spinner } from './index.js';

it('is named by its label, by aria-label or by default', async () => {
  const { container } = render(
    <>
      <Spinner label="Saving" />
      <Spinner aria-label="Loading invoices" />
      <Spinner />
    </>,
  );
  const spinners = screen.getAllByRole('progressbar');
  expect(spinners[0]).toHaveAccessibleName('Saving');
  expect(spinners[1]).toHaveAccessibleName('Loading invoices');
  expect(spinners[2]).toHaveAccessibleName('Loading');
  const { violations } = await axe.run(container, { rules: { region: { enabled: false } } });
  expect(violations).toEqual([]);
});

it('does not change the name of a button when it is the icon', () => {
  render(<Button icon={<Spinner size="small" color="inherit" />}>Save</Button>);
  expect(screen.getByRole('button')).toHaveAccessibleName('Save');
});

it('forwards ref, class name and native props', () => {
  const ref = createRef<HTMLSpanElement>();
  render(<Spinner ref={ref} className="custom" id="spinner" />);
  expect(ref.current).toBe(screen.getByRole('progressbar'));
  expect(ref.current).toHaveClass('alp-Spinner', 'custom');
  expect(ref.current).toHaveAttribute('id', 'spinner');
});
