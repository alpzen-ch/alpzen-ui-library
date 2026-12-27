import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Link } from './index.js';

it('is a link', () => {
  render(<Link href="/docs">Docs</Link>);
  expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs');
});

it('is a button that does not submit forms with as="button"', () => {
  render(<Link as="button">Show more</Link>);
  expect(screen.getByRole('button', { name: 'Show more' })).toHaveAttribute('type', 'button');
});
