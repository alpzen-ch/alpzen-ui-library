import type { ComponentPropsWithoutRef, MouseEvent } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export type TableSize = 'small' | 'medium';
export type SortDirection = 'ascending' | 'descending';
export type CellAlign = 'start' | 'center' | 'end';

export interface TableProps extends ComponentPropsWithoutRef<'table'> {
  /** Row height. @default 'medium' */
  size?: TableSize;
}

export type TableHeaderProps = ComponentPropsWithoutRef<'thead'>;
export type TableBodyProps = ComponentPropsWithoutRef<'tbody'>;
export type TableRowProps = ComponentPropsWithoutRef<'tr'>;

export interface TableCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'align'> {
  /** Use `end` for numbers. @default 'start' */
  align?: CellAlign;
}

export interface SortData {
  /** Direction to sort by next. */
  sortDirection: SortDirection;
}

export interface TableHeaderCellProps extends Omit<ComponentPropsWithoutRef<'th'>, 'align'> {
  /** Use `end` for numbers. @default 'start' */
  align?: CellAlign;
  /** Current sort direction. Leave it out when the table is sorted by another column. */
  sortDirection?: SortDirection;
  /** Makes the header a button. The table does not sort by itself: sort the rows here. */
  onSort?: (event: MouseEvent<HTMLButtonElement>, data: SortData) => void;
  /** Button of a sortable header. */
  button?: Slot<'button'>;
  /** Icon of a sortable header. */
  sortIcon?: Slot<'span'>;
}

export interface TableHeaderCellState {
  align: CellAlign;
  size: TableSize;
  sortDirection: SortDirection | undefined;
  root: ResolvedSlot<'th'>;
  button: ResolvedSlot<'button'> | undefined;
  sortIcon: ResolvedSlot<'span'> | undefined;
}
