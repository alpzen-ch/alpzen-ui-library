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

const useStyles = makeStyles({
  root: { position: 'relative' },
  rootSmall: { height: '24px' },
  rootMedium: { height: '32px' },
  rootLarge: { height: '40px' },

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
  // The space at the end is for the icon.
  small: {
    paddingBlock: 0,
    paddingInlineStart: tokens.spacingS,
    paddingInlineEnd: '24px',
    fontSize: tokens.fontSizeBase200,
  },
  medium: {
    paddingBlock: 0,
    paddingInlineStart: tokens.spacingMNudge,
    paddingInlineEnd: '32px',
    fontSize: tokens.fontSizeBase300,
  },
  large: {
    paddingBlock: 0,
    paddingInlineStart: tokens.spacingM,
    paddingInlineEnd: '36px',
    fontSize: tokens.fontSizeBase400,
  },
  icon: {
    position: 'absolute',
    insetInlineEnd: tokens.spacingS,
    display: 'inline-flex',
    pointerEvents: 'none',
    fontSize: '16px',
    color: tokens.colorNeutralForeground3,
  },
  iconSmall: { insetInlineEnd: tokens.spacingSNudge, fontSize: '14px' },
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
        size === 'small' && styles.iconSmall,
        disabled && styles.iconDisabled,
        icon.className,
      ),
    },
  };
};
