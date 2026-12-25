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
  small: { height: '32px', padding: `${tokens.spacingXS} ${tokens.spacingS}` },
  medium: { height: '44px', padding: `${tokens.spacingS} ${tokens.spacingM}` },
  start: { textAlign: 'start' },
  center: { textAlign: 'center' },
  end: { textAlign: 'end', fontVariantNumeric: 'tabular-nums' },
});

/** Styles shared by header and body cells. */
export const useCellStyles = (size: TableSize, align: CellAlign): string => {
  const styles = useStyles();
  return mergeClasses(styles.base, styles[size], styles[align]);
};
