'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import type { TabListState } from './Tabs.types.js';

export const tabListClassNames = { root: 'alp-TabList', indicator: 'alp-TabList__indicator' };

const useStyles = makeStyles({
  root: {
    position: 'relative',
    // Keeps the indicator behind the tabs, but in front of the background of the list.
    isolation: 'isolate',
    display: 'flex',
    boxSizing: 'border-box',
    fontFamily: tokens.fontFamilyBase,
  },
  vertical: { flexDirection: 'column', width: 'max-content' },
  underline: { gap: tokens.spacingXS, boxShadow: `inset 0 -1px 0 ${tokens.colorNeutralStroke2}` },
  underlineVertical: { boxShadow: 'none' },
  segmented: {
    width: 'max-content',
    maxWidth: '100%',
    gap: tokens.spacingXXS,
    padding: '3px',
    backgroundColor: tokens.colorNeutralBackground3,
    borderRadius: '11px',
    cornerShape: tokens.cornerShapeSmooth,
  },

  indicator: {
    position: 'absolute',
    zIndex: -1,
    opacity: 0,
    pointerEvents: 'none',
    transitionProperty: 'transform, width, height',
    transitionDuration: tokens.durationSlow,
    transitionTimingFunction: tokens.curveDecelerate,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
  },
  indicatorUnderline: {
    '::after': {
      content: '""',
      position: 'absolute',
      insetInlineStart: tokens.spacingS,
      insetInlineEnd: tokens.spacingS,
      bottom: 0,
      height: tokens.strokeWidthThick,
      backgroundColor: tokens.colorBrandStroke1,
      borderRadius: tokens.borderRadiusCircular,
      '@media (forced-colors: active)': { backgroundColor: 'Highlight' },
    },
  },
  indicatorVertical: {
    '::after': {
      insetInlineStart: 0,
      insetInlineEnd: 'auto',
      top: tokens.spacingSNudge,
      bottom: tokens.spacingSNudge,
      width: tokens.strokeWidthThick,
      height: 'auto',
    },
  },
  indicatorSegmented: {
    backgroundColor: tokens.colorNeutralBackgroundControl,
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
    boxShadow: tokens.shadow4,
    '@media (forced-colors: active)': { backgroundColor: 'Highlight' },
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useTabListStyles = (state: TabListState): TabListState => {
  const styles = useStyles();
  const { appearance, vertical, indicator } = state;
  const underline = appearance === 'underline';
  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        tabListClassNames.root,
        styles.root,
        styles[appearance],
        vertical && styles.vertical,
        vertical && underline && styles.underlineVertical,
        state.root.className,
      ),
    },
    indicator: indicator && {
      ...indicator,
      className: mergeClasses(
        tabListClassNames.indicator,
        styles.indicator,
        underline ? styles.indicatorUnderline : styles.indicatorSegmented,
        underline && vertical && styles.indicatorVertical,
        indicator.className,
      ),
    },
  };
};
