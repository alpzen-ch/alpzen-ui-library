'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createFocusOutlineStyle, createHoverStyle } from '../../utilities/index.js';
import type { TabState } from './Tabs.types.js';

export const tabClassNames = { root: 'alp-Tab', icon: 'alp-Tab__icon' };

const useStyles = makeStyles({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxSizing: 'border-box',
    margin: 0,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    color: tokens.colorNeutralForeground3,
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    fontWeight: tokens.fontWeightMedium,
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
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
  },
  focus: createFocusOutlineStyle(),
  // Inside the edge, because the list is directly next to the tab.
  focusInside: { ':focus-visible': { outlineOffset: '-2px' } },
  // The indicator already highlights the selected tab.
  selected: {
    color: tokens.colorNeutralForeground1,
    ...createHoverStyle({ backgroundColor: 'transparent' }),
    ':active': { backgroundColor: 'transparent' },
  },
  selectedSegmented: {
    '@media (forced-colors: active)': { color: 'HighlightText', forcedColorAdjust: 'none' },
  },
  vertical: { justifyContent: 'flex-start' },
  disabled: {
    cursor: 'not-allowed',
    color: tokens.colorNeutralForegroundDisabled,
    ...createHoverStyle({
      color: tokens.colorNeutralForegroundDisabled,
      backgroundColor: 'transparent',
    }),
    ':active': {
      color: tokens.colorNeutralForegroundDisabled,
      backgroundColor: 'transparent',
    },
    '@media (forced-colors: active)': { color: 'GrayText' },
  },

  small: {
    minHeight: '24px',
    padding: `0 ${tokens.spacingS}`,
    gap: tokens.spacingXS,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },
  medium: {
    minHeight: '30px',
    padding: `0 ${tokens.spacingM}`,
    gap: tokens.spacingSNudge,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    minHeight: '38px',
    padding: `0 ${tokens.spacingL}`,
    gap: tokens.spacingS,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
  },
  underlineSmall: { minHeight: '32px' },
  underlineMedium: { minHeight: '40px' },
  underlineLarge: { minHeight: '48px' },
  icon: { display: 'inline-flex', flexShrink: 0, fontSize: '1.25em' },
});

const underlineSize = {
  small: 'underlineSmall',
  medium: 'underlineMedium',
  large: 'underlineLarge',
} as const;

/** Returns the state with the class names of the Alpzen design added. */
export const useTabStyles = (state: TabState): TabState => {
  const styles = useStyles();
  const { appearance, size, vertical, selected, disabled, icon } = state;
  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        tabClassNames.root,
        styles.base,
        styles.focus,
        styles.focusInside,
        styles[size],
        appearance === 'underline' && !vertical && styles[underlineSize[size]],
        vertical && styles.vertical,
        selected && styles.selected,
        selected && appearance === 'segmented' && styles.selectedSegmented,
        disabled && styles.disabled,
        state.root.className,
      ),
    },
    icon: icon && {
      ...icon,
      className: mergeClasses(tabClassNames.icon, styles.icon, icon.className),
    },
  };
};
