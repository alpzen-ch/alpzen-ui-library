import type { GriffelStyle } from '@griffel/react';
import { tokens } from '../theme/index.js';

const motions = {
  /** Colors and shadows that follow the pointer. */
  state: [tokens.durationFast, tokens.curveEasyEase],
  /** Small things that appear, such as a check mark. */
  appear: [tokens.durationFast, tokens.curveDecelerate],
  /** Things that change place, such as a thumb. */
  move: [tokens.durationNormal, tokens.curveDecelerate],
  /** Larger areas that open or travel. */
  expand: [tokens.durationSlow, tokens.curveDecelerate],
} as const;

/** Transition with the timing of the library. Ends at once for people who prefer less motion. */
export const createTransitionStyle = (
  properties: string,
  motion: keyof typeof motions = 'state',
): GriffelStyle => ({
  transitionProperty: properties,
  transitionDuration: motions[motion][0],
  transitionTimingFunction: motions[motion][1],
  '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
});

/**
 * Hover styles for devices with a mouse. On touch devices, a plain `:hover` would stick after a
 * tap. Rules in media queries win over others, so the pressed state is excluded here.
 */
export const createHoverStyle = (style: GriffelStyle): GriffelStyle => ({
  '@media (hover: hover)': { ':hover:not(:active)': style },
});

/** Reacts at once when pressed. The way back uses the transition of the element. */
export const createPressStyle = (): GriffelStyle => ({
  ':active': { transitionDuration: tokens.durationUltraFast },
  '@media (prefers-reduced-motion: no-preference)': { ':active': { transform: 'scale(0.98)' } },
});
