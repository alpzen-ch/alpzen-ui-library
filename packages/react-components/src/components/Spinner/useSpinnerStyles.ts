'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens, typography } from '../../theme/index.js';
import type { SpinnerState } from './Spinner.types.js';

export const spinnerClassNames = {
  root: 'alp-Spinner',
  indicator: 'alp-Spinner__indicator',
  label: 'alp-Spinner__label',
};

const useStyles = makeStyles({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacingS,
    verticalAlign: 'middle',
    fontFamily: tokens.fontFamilyBase,
  },
  below: { flexDirection: 'column', textAlign: 'center' },

  indicator: {
    flexShrink: 0,
    aspectRatio: '1',
    animationName: { to: { transform: 'rotate(360deg)' } },
    animationDuration: '800ms',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    // Still shows that something is going on, but without movement.
    '@media (prefers-reduced-motion: reduce)': {
      animationName: { '50%': { opacity: 0.4 } },
      animationDuration: '2s',
      animationTimingFunction: tokens.curveEasyEase,
    },
    '& > svg': { display: 'block' },
  },
  brand: { color: tokens.colorBrandForeground1 },
  inherit: { color: 'inherit' },
  small: { width: tokens.iconSizeSmall, strokeWidth: tokens.strokeWidthThick },
  medium: { width: tokens.iconSizeLarge, strokeWidth: tokens.strokeWidthThick },
  large: { width: tokens.spacingXXXL, strokeWidth: tokens.strokeWidthThicker },

  label: typography.body,
  labelBrand: { color: tokens.colorNeutralForeground2 },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useSpinnerStyles = (state: SpinnerState): SpinnerState => {
  const styles = useStyles();
  const { size, color, labelPosition, root, indicator, label } = state;
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        spinnerClassNames.root,
        styles.root,
        labelPosition === 'below' && styles.below,
        root.className,
      ),
    },
    indicator: {
      ...indicator,
      className: mergeClasses(
        spinnerClassNames.indicator,
        styles.indicator,
        styles[color],
        styles[size],
        indicator.className,
      ),
    },
    label: label && {
      ...label,
      className: mergeClasses(
        spinnerClassNames.label,
        styles.label,
        color === 'brand' && styles.labelBrand,
        label.className,
      ),
    },
  };
};
