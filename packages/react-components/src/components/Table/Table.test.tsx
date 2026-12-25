import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { useState } from 'react';
import { expect, it } from 'vitest';
import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from './index.js';
import type { SortDirection } from './index.js';

const Example = () => {
  const [sortDirection, setSortDirection] = useState<SortDirection>();
  return (
    <Table aria-label="Invoices">
      <TableHeader>
        <TableRow>
          <TableHeaderCell>Customer</TableHeaderCell>
          <TableHeaderCell
            align="end"
            sortDirection={sortDirection}
            onSort={(_, data) => setSortDirection(data.sortDirection)}
          >
            Amount
          </TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Nordwand AG</TableCell>
          <TableCell align="end">100</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

it('renders native table semantics without axe violations', async () => {
  const { container } = render(<Example />);
  expect(screen.getByRole('table', { name: 'Invoices' })).toBeInTheDocument();
  expect(screen.getAllByRole('columnheader')).toHaveLength(2);
  expect(screen.getByRole('cell', { name: '100' })).not.toHaveAttribute('align');
  const { violations } = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
  });
  expect(violations).toEqual([]);
});

it('toggles the sort direction with the keyboard', async () => {
  render(<Example />);
  const header = screen.getByRole('columnheader', { name: 'Amount' });
  expect(header).not.toHaveAttribute('aria-sort');

  await userEvent.tab();
  expect(screen.getByRole('button', { name: 'Amount' })).toHaveFocus();
  await userEvent.keyboard('{Enter}');
  expect(header).toHaveAttribute('aria-sort', 'ascending');
  await userEvent.keyboard(' ');
  expect(header).toHaveAttribute('aria-sort', 'descending');
});

it('has no button when the column is not sortable', () => {
  render(<Example />);
  expect(screen.getAllByRole('button')).toHaveLength(1);
});
