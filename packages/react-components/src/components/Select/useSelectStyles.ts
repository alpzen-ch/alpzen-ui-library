'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { useFrameClassName } from '../shared/useFrameClassName.js';
import type { SelectState } from './Select.types.js';

export const selectClassNames = {
  root: 'alp-Select',
  select: 'alp-Select__select',
  icon: 'alp-Select__icon',
};

const iconSpace = `calc(${tokens.iconSizeSmall} + 2 * ${tokens.spacingS})`;

const useStyles = makeStyles({
  root: { position: 'relative' },
  rootSmall: { height: tokens.controlHeightSmall },
  rootMedium: { height: tokens.controlHeightMedium },
  rootLarge: { height: tokens.controlHeightLarge },

  select: {
    appearance: 'none',
    height: '100%',
    cursor: 'pointer',
    textOverflow: 'ellipsis',
    boxSizing: 'border-box',
    width: '100%',
    minWidth: 0,
    margin: 0,
    color: 'inherit',
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    borderRadius: 'inherit',
    ...shorthands.borderStyle('none'),
    // The root shows the focus.
    outlineStyle: 'none',
    // Some browsers draw the list with the colors of the page.
    '& option, & optgroup': {
      color: tokens.colorNeutralForeground1,
      backgroundColor: tokens.colorNeutralBackgroundFloating,
    },
    '& option:disabled': { color: tokens.colorNeutralForegroundDisabled },
  },
  disabled: { cursor: 'not-allowed', opacity: 1 },
  // The space at the end is for the icon. Without a line height, the browser takes one that depends
  // on the installed fonts.
  small: {
    paddingBlock: 0,
    paddingInlineStart: tokens.fieldPaddingSmall,
    paddingInlineEnd: iconSpace,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },
  medium: {
    paddingBlock: 0,
    paddingInlineStart: tokens.fieldPaddingMedium,
    paddingInlineEnd: iconSpace,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    paddingBlock: 0,
    paddingInlineStart: tokens.fieldPaddingLarge,
    paddingInlineEnd: iconSpace,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
  },
  icon: {
    position: 'absolute',
    insetInlineEnd: tokens.spacingS,
    display: 'inline-flex',
    pointerEvents: 'none',
    fontSize: tokens.iconSizeSmall,
    color: tokens.colorNeutralForeground3,
  },
  iconDisabled: { color: 'inherit' },
});

const rootStyle = { small: 'rootSmall', medium: 'rootMedium', large: 'rootLarge' } as const;

/** Returns the state with the class names of the Alpzen design added. */
export const useSelectStyles = (state: SelectState): SelectState => {
  const styles = useStyles();
  const frame = useFrameClassName(state);
  const { size, disabled, root, select, icon } = state;
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        selectClassNames.root,
        frame,
        styles.root,
        styles[rootStyle[size]],
        root.className,
      ),
    },
    select: {
      ...select,
      className: mergeClasses(
        selectClassNames.select,
        styles.select,
        styles[size],
        disabled && styles.disabled,
        select.className,
      ),
    },
    icon: icon && {
      ...icon,
      className: mergeClasses(
        selectClassNames.icon,
        styles.icon,
        disabled && styles.iconDisabled,
        icon.className,
      ),
    },
  };
};
