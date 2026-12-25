import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { Badge, badgeClassNames } from './index.js';

it('renders text, a decorative icon and forwards ref and className', () => {
  const ref = createRef<HTMLSpanElement>();
  render(
    <Badge ref={ref} color="success" icon={<svg />} className="custom">
      Paid
    </Badge>,
  );
  expect(screen.getByText('Paid')).toBe(ref.current);
  expect(ref.current).toHaveClass(badgeClassNames.root, 'custom');
  expect(ref.current?.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  expect(ref.current).not.toHaveAttribute('color');
});

it('uses different styles per appearance', () => {
  render(
    <>
      <Badge appearance="tint">a</Badge>
      <Badge appearance="filled">b</Badge>
      <Badge appearance="outline">c</Badge>
    </>,
  );
  const classes = ['a', 'b', 'c'].map((text) => screen.getByText(text).className);
  expect(new Set(classes).size).toBe(3);
});
