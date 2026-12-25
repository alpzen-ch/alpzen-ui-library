'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';

const useFrameStyles = makeStyles({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    minWidth: 0,
    verticalAlign: 'middle',
    fontFamily: tokens.fontFamilyBase,
    color: tokens.colorNeutralForeground1,
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    ...shorthands.borderColor(tokens.colorNeutralStrokeControl),
    transitionProperty: 'background-color, border-color',
    transitionDuration: tokens.durationFaster,
    transitionTimingFunction: tokens.curveEasyEase,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
    '@media (hover: hover)': {
      ':hover:not(:focus-within)': {
        ...shorthands.borderColor(tokens.colorNeutralStrokeAccessible),
      },
    },
    // The ring lies on the border, so that the field does not seem to grow.
    ':focus-within': {
      ...shorthands.borderColor(tokens.colorStrokeFocus),
      outlineWidth: tokens.strokeWidthThick,
      outlineStyle: 'solid',
      outlineColor: tokens.colorStrokeFocus,
      outlineOffset: '-1px',
    },
  },
  outline: { backgroundColor: tokens.colorNeutralBackground1 },
  filled: { backgroundColor: tokens.colorNeutralBackground3 },
  invalid: {
    ...shorthands.borderColor(tokens.colorDangerForeground),
    '@media (hover: hover)': {
      ':hover:not(:focus-within)': { ...shorthands.borderColor(tokens.colorDangerForeground) },
    },
    ':focus-within': {
      ...shorthands.borderColor(tokens.colorDangerForeground),
      outlineColor: tokens.colorDangerForeground,
    },
  },
  disabled: {
    color: tokens.colorNeutralForegroundDisabled,
    backgroundColor: tokens.colorNeutralBackgroundDisabled,
    cursor: 'not-allowed',
    ...shorthands.borderColor(tokens.colorNeutralStrokeDisabled),
    '@media (hover: hover)': {
      ':hover:not(:focus-within)': { ...shorthands.borderColor(tokens.colorNeutralStrokeDisabled) },
    },
    '@media (forced-colors: active)': { ...shorthands.borderColor('GrayText') },
  },
});

interface FrameState {
  appearance: 'outline' | 'filled';
  disabled: boolean;
  invalid: boolean;
}

/** Class name of the frame around text fields, with hover, focus, error and disabled state. */
export const useFrameClassName = ({ appearance, disabled, invalid }: FrameState): string => {
  const styles = useFrameStyles();
  return mergeClasses(
    styles.base,
    styles[appearance],
    invalid && styles.invalid,
    disabled && styles.disabled,
  );
};
