import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Divider } from './index.js';

it('is a separator with its direction', () => {
  const { rerender } = render(<Divider />);
  expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'horizontal');
  rerender(<Divider vertical>or</Divider>);
  expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  expect(screen.getByRole('separator')).toHaveTextContent('or');
});
