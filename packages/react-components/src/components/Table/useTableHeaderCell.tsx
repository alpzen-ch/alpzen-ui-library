'use client';

import { useContext } from 'react';
import type { MouseEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { Icon } from '../shared/Icon.js';
import { TableSizeContext } from './TableContext.js';
import type { TableHeaderCellProps, TableHeaderCellState } from './Table.types.js';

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
          defaultProps: { 'aria-hidden': true, children: <Icon name="arrowUp" /> },
        })
      : undefined,
  };
};
