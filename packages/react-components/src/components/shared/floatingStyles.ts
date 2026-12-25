import { shorthands } from '@griffel/react';
import type { GriffelStyle } from '@griffel/react';
import { tokens } from '../../theme/index.js';

/** Looks of everything that floats above the page. */
export const floatingSurface: GriffelStyle = {
  boxSizing: 'border-box',
  color: tokens.colorNeutralForeground1,
  backgroundColor: tokens.colorNeutralBackgroundFloating,
  backgroundImage: tokens.gradientFloating,
  cornerShape: tokens.cornerShapeSmooth,
  fontFamily: tokens.fontFamilyBase,
  ...shorthands.borderWidth(tokens.strokeWidthThin),
  ...shorthands.borderStyle('solid'),
  ...shorthands.borderColor(tokens.colorNeutralStroke2),
};

/** Replaces the browser styles of `popover` and text styles that would be inherited. */
export const popoverReset: GriffelStyle = {
  right: 'auto',
  bottom: 'auto',
  margin: 0,
  width: 'max-content',
  textAlign: 'start',
  textTransform: 'none',
  letterSpacing: 'normal',
  cursor: 'default',
};

export const appear = (from: GriffelStyle): GriffelStyle => ({
  animationName: { from: { opacity: 0, ...from }, to: { opacity: 1 } } as never,
  animationDuration: tokens.durationFast,
  animationTimingFunction: tokens.curveDecelerate,
  '@media (prefers-reduced-motion: reduce)': { animationDuration: '0.01ms' },
});
