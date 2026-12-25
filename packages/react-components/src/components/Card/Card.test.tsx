import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';
import { Card, CardFooter, CardHeader, cardClassNames } from './index.js';

it('renders the chosen element and forwards ref and className', () => {
  const ref = createRef<HTMLElement>();
  render(
    <Card as="section" aria-label="Revenue" ref={ref} className="custom">
      Content
    </Card>,
  );
  expect(screen.getByRole('region', { name: 'Revenue' })).toBe(ref.current);
  expect(ref.current).toHaveClass(cardClassNames.root, 'custom');
});

it('renders a link card', () => {
  render(
    <Card as="a" href="/customers">
      Customers
    </Card>,
  );
  expect(screen.getByRole('link', { name: 'Customers' })).toHaveAttribute('href', '/customers');
});

it('renders only the header slots that have a value', () => {
  const { container } = render(
    <Card>
      <CardHeader
        header={{ as: 'h2', children: 'Invoices' }}
        description="Last 30 days"
        action={<button>More</button>}
      />
      <CardFooter>Footer</CardFooter>
    </Card>,
  );
  expect(screen.getByRole('heading', { level: 2, name: 'Invoices' })).toBeInTheDocument();
  expect(screen.getByText('Last 30 days')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'More' })).toBeInTheDocument();
  expect(container.querySelector('.alp-CardHeader__image')).toBeNull();
});
