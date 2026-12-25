import type { GriffelStyle } from '@griffel/react';
import { tokens } from '../theme/index.js';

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
