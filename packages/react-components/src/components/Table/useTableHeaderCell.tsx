'use client';

import { useContext } from 'react';
import type { MouseEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { TableSizeContext } from './TableContext.js';
import type { TableHeaderCellProps, TableHeaderCellState } from './Table.types.js';

const arrow = (
  <svg width="1em" height="1em" viewBox="0 0 12 12" fill="none" stroke="currentColor">
    <path
      d="M6 10V2M2.5 5.5 6 2l3.5 3.5"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Behavior and accessibility of the header cell, without styles. */
export const useTableHeaderCell = (
  { align = 'start', sortDirection, onSort, button, sortIcon, ...rest }: TableHeaderCellProps,
  ref: Ref<HTMLTableCellElement>,
): TableHeaderCellState => {
  const size = useContext(TableSizeContext);
  const sortable = Boolean(onSort);

  return {
    align,
    size,
    sortDirection,
    root: slot.always(
      { scope: 'col', 'aria-sort': sortDirection, ...rest, ref },
      { elementType: 'th' },
    ),
    button: sortable
      ? slot.optional(button, {
          elementType: 'button',
          renderByDefault: true,
          defaultProps: {
            type: 'button',
            onClick: (event: MouseEvent<HTMLButtonElement>) =>
              onSort?.(event, {
                sortDirection: sortDirection === 'ascending' ? 'descending' : 'ascending',
              }),
          },
        })
      : undefined,
    sortIcon: sortable
      ? slot.optional(sortIcon, {
          elementType: 'span',
          renderByDefault: true,
          defaultProps: { 'aria-hidden': true, children: arrow },
        })
      : undefined,
  };
};
