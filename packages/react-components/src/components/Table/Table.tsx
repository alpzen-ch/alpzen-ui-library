'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef, useContext } from 'react';
import { tokens } from '../../theme/index.js';
import { TableSizeContext } from './TableContext.js';
import type {
  TableBodyProps,
  TableCellProps,
  TableHeaderProps,
  TableProps,
  TableRowProps,
} from './Table.types.js';
import { useCellStyles } from './useCellStyles.js';

export const tableClassNames = {
  table: 'alp-Table',
  header: 'alp-TableHeader',
  body: 'alp-TableBody',
  row: 'alp-TableRow',
  cell: 'alp-TableCell',
};

const useStyles = makeStyles({
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    borderSpacing: 0,
    color: tokens.colorNeutralForeground1,
    fontFamily: tokens.fontFamilyBase,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  body: {
    '@media (hover: hover)': {
      '& > tr:hover': { backgroundColor: tokens.colorSubtleBackgroundHover },
    },
    '& > tr:last-child > *': { borderBottomColor: 'transparent' },
  },
});

/** Table for structured data. Needs a `<caption>`, `aria-label` or `aria-labelledby`. */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table(
  { size = 'medium', className, ...rest },
  ref,
) {
  const styles = useStyles();
  return (
    <TableSizeContext.Provider value={size}>
      <table
        {...rest}
        ref={ref}
        className={mergeClasses(tableClassNames.table, styles.table, className)}
      />
    </TableSizeContext.Provider>
  );
});

/** Contains the `TableRow` with the column headers. */
export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  function TableHeader({ className, ...rest }, ref) {
    return (
      <thead {...rest} ref={ref} className={mergeClasses(tableClassNames.header, className)} />
    );
  },
);

/** Contains a `TableRow` for each entry. */
export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(function TableBody(
  { className, ...rest },
  ref,
) {
  const styles = useStyles();
  return (
    <tbody
      {...rest}
      ref={ref}
      className={mergeClasses(tableClassNames.body, styles.body, className)}
    />
  );
});

/** One row with `TableCell`s, or with `TableHeaderCell`s in the header. */
export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { className, ...rest },
  ref,
) {
  return <tr {...rest} ref={ref} className={mergeClasses(tableClassNames.row, className)} />;
});

/** One value. */
export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align = 'start', className, ...rest },
  ref,
) {
  const cellClass = useCellStyles(useContext(TableSizeContext), align);
  return (
    <td {...rest} ref={ref} className={mergeClasses(tableClassNames.cell, cellClass, className)} />
  );
});
