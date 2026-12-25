'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createFocusOutlineStyle, createHoverStyle } from '../../utilities/index.js';
import type { TableHeaderCellState } from './Table.types.js';
import { useCellStyles } from './useCellStyles.js';

export const tableHeaderCellClassNames = {
  root: 'alp-TableHeaderCell',
  button: 'alp-TableHeaderCell__button',
  sortIcon: 'alp-TableHeaderCell__sortIcon',
};

const useStyles = makeStyles({
  root: {
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
    fontWeight: tokens.fontWeightMedium,
    whiteSpace: 'nowrap',
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: tokens.spacingXS,
    marginBlock: 0,
    // Enlarges the click area without moving the text.
    marginInline: `calc(-1 * ${tokens.spacingXS})`,
    padding: tokens.spacingXS,
    color: 'inherit',
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
    cursor: 'pointer',
    borderRadius: tokens.borderRadiusSmall,
    ...shorthands.borderStyle('none'),
    transitionProperty: 'background-color, color',
    transitionDuration: tokens.durationFast,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
    ...createHoverStyle({
      color: tokens.colorNeutralForeground1,
      backgroundColor: tokens.colorSubtleBackgroundHover,
    }),
    ':active': {
      color: tokens.colorNeutralForeground1,
      backgroundColor: tokens.colorSubtleBackgroundPressed,
      transitionDuration: tokens.durationUltraFast,
    },
    ':hover > span': { opacity: 1 },
    ':focus-visible > span': { opacity: 1 },
  },
  focus: createFocusOutlineStyle(),
  sorted: { color: tokens.colorNeutralForeground1 },
  sortIcon: {
    display: 'inline-flex',
    opacity: 0,
    // Without hover, nothing else would show that the column can be sorted.
    '@media (hover: none)': { opacity: 0.6 },
    transitionProperty: 'opacity, transform',
    transitionDuration: tokens.durationFast,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
  },
  iconVisible: { opacity: 1, '@media (hover: none)': { opacity: 1 } },
  iconDescending: { transform: 'rotate(180deg)' },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useTableHeaderCellStyles = (state: TableHeaderCellState): TableHeaderCellState => {
  const styles = useStyles();
  const cellClass = useCellStyles(state.size, state.align);
  const { sortDirection, button, sortIcon } = state;

  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        tableHeaderCellClassNames.root,
        cellClass,
        styles.root,
        state.root.className,
      ),
    },
    button: button && {
      ...button,
      className: mergeClasses(
        tableHeaderCellClassNames.button,
        styles.button,
        styles.focus,
        sortDirection && styles.sorted,
        button.className,
      ),
    },
    sortIcon: sortIcon && {
      ...sortIcon,
      className: mergeClasses(
        tableHeaderCellClassNames.sortIcon,
        styles.sortIcon,
        sortDirection && styles.iconVisible,
        sortDirection === 'descending' && styles.iconDescending,
        sortIcon.className,
      ),
    },
  };
};
