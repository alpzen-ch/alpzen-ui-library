'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createTransitionStyle } from '../../utilities/index.js';
import type { ProgressBarState } from './ProgressBar.types.js';

export const progressBarClassNames = { root: 'alp-ProgressBar', bar: 'alp-ProgressBar__bar' };

const useStyles = makeStyles({
  root: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: tokens.borderRadiusCircular,
    backgroundColor: tokens.colorNeutralBackgroundSkeleton,
    '@media (forced-colors: active)': {
      outlineWidth: tokens.strokeWidthThin,
      outlineStyle: 'solid',
    },
  },
  medium: { height: tokens.spacingXS },
  large: { height: tokens.spacingS },
  bar: {
    height: '100%',
    borderRadius: tokens.borderRadiusCircular,
    ...createTransitionStyle('width', 'expand'),
    '@media (forced-colors: active)': { backgroundColor: 'Highlight' },
  },
  indeterminate: {
    width: '33%',
    animationName: {
      from: { transform: 'translateX(-100%)' },
      to: { transform: 'translateX(300%)' },
    },
    animationDuration: '1.6s',
    animationTimingFunction: tokens.curveEasyEase,
    animationIterationCount: 'infinite',
    // Still shows that something is going on, but without movement.
    '@media (prefers-reduced-motion: reduce)': {
      width: '100%',
      animationName: { '50%': { opacity: 0.4 } },
      animationDuration: '2s',
    },
  },
  brand: { backgroundColor: tokens.colorBrandStroke1 },
  success: { backgroundColor: tokens.colorSuccessForeground },
  warning: { backgroundColor: tokens.colorWarningForeground },
  danger: { backgroundColor: tokens.colorDangerForeground },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useProgressBarStyles = (state: ProgressBarState): ProgressBarState => {
  const styles = useStyles();
  const { color, thickness, indeterminate, root, bar } = state;
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        progressBarClassNames.root,
        styles.root,
        styles[thickness],
        root.className,
      ),
    },
    bar: {
      ...bar,
      className: mergeClasses(
        progressBarClassNames.bar,
        styles[color],
        styles.bar,
        indeterminate && styles.indeterminate,
        bar.className,
      ),
    },
  };
};
