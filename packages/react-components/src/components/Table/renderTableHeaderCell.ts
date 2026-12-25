import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { TableHeaderCellState } from './Table.types.js';

/** Markup of the header cell. */
export const renderTableHeaderCell = ({
  root,
  button,
  sortIcon,
}: TableHeaderCellState): ReactElement | null =>
  button
    ? renderSlot(root, renderSlot(button, root.children, renderSlot(sortIcon)))
    : renderSlot(root);
