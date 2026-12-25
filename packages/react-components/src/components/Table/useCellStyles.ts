'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import type { CellAlign, TableSize } from './Table.types.js';

const useStyles = makeStyles({
  base: {
    boxSizing: 'border-box',
    verticalAlign: 'middle',
    borderBottomWidth: tokens.strokeWidthThin,
    borderBottomStyle: 'solid',
    borderBottomColor: tokens.colorNeutralStroke2,
  },
  small: { height: tokens.rowHeightSmall, padding: `${tokens.spacingXS} ${tokens.spacingS}` },
  medium: { height: tokens.rowHeightMedium, padding: `${tokens.spacingSNudge} ${tokens.spacingM}` },
  start: { textAlign: 'start' },
  center: { textAlign: 'center' },
  // Mostly numbers, which should line up and stay on one line.
  end: { textAlign: 'end', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
});

/** Styles shared by header and body cells. */
export const useCellStyles = (size: TableSize, align: CellAlign): string => {
  const styles = useStyles();
  return mergeClasses(styles.base, styles[size], styles[align]);
};
