'use client';

import { forwardRef } from 'react';
import { renderTableHeaderCell } from './renderTableHeaderCell.js';
import type { TableHeaderCellProps } from './Table.types.js';
import { useTableHeaderCell } from './useTableHeaderCell.js';
import { useTableHeaderCellStyles } from './useTableHeaderCellStyles.js';

/** Column header. With `onSort` it becomes a button that asks for a new sort direction. */
export const TableHeaderCell = forwardRef<HTMLTableCellElement, TableHeaderCellProps>(
  function TableHeaderCell(props, ref) {
    return renderTableHeaderCell(useTableHeaderCellStyles(useTableHeaderCell(props, ref)));
  },
);
