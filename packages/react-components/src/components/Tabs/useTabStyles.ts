'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import {
  createFocusOutlineStyle,
  createHoverStyle,
  createTransitionStyle,
} from '../../utilities/index.js';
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
    ...createTransitionStyle('background-color, color'),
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
    minHeight: tokens.controlHeightSmall,
    padding: `0 ${tokens.controlPaddingSmall}`,
    gap: tokens.spacingXS,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },
  medium: {
    minHeight: tokens.controlHeightMedium,
    padding: `0 ${tokens.controlPaddingMedium}`,
    gap: tokens.spacingSNudge,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    minHeight: tokens.controlHeightLarge,
    padding: `0 ${tokens.controlPaddingLarge}`,
    gap: tokens.spacingS,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
  },
  underlineSmall: { minHeight: `calc(${tokens.controlHeightSmall} + 8px)` },
  segmentedSmall: { minHeight: `max(24px, calc(${tokens.controlHeightSmall} - 4px))` },
  underlineMedium: { minHeight: `calc(${tokens.controlHeightMedium} + 8px)` },
  segmentedMedium: { minHeight: `max(24px, calc(${tokens.controlHeightMedium} - 4px))` },
  underlineLarge: { minHeight: `calc(${tokens.controlHeightLarge} + 8px)` },
  segmentedLarge: { minHeight: `max(24px, calc(${tokens.controlHeightLarge} - 4px))` },
  // The list around it has 2px padding, so that both together are as high as a button.
  segmented: { borderRadius: tokens.borderRadiusSmall },
  icon: { display: 'inline-flex', flexShrink: 0, marginInlineStart: '-2px' },
  iconSmall: { fontSize: tokens.iconSizeSmall },
  iconMedium: { fontSize: tokens.iconSizeMedium },
  iconLarge: { fontSize: tokens.iconSizeLarge },
});

const segmentedSize = {
  small: 'segmentedSmall',
  medium: 'segmentedMedium',
  large: 'segmentedLarge',
} as const;

const iconSize = { small: 'iconSmall', medium: 'iconMedium', large: 'iconLarge' } as const;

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
        appearance === 'segmented' && styles.segmented,
        appearance === 'segmented' && styles[segmentedSize[size]],
        vertical && styles.vertical,
        selected && styles.selected,
        selected && appearance === 'segmented' && styles.selectedSegmented,
        disabled && styles.disabled,
        state.root.className,
      ),
    },
    icon: icon && {
      ...icon,
      className: mergeClasses(
        tabClassNames.icon,
        styles.icon,
        styles[iconSize[size]],
        icon.className,
      ),
    },
  };
};
