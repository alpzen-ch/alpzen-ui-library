import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { BadgeProps, BadgeState } from './Badge.types.js';

/** Resolves the props of the badge, without styles. */
export const useBadge = (
  {
    appearance = 'tint',
    color = 'neutral',
    size = 'medium',
    shape = 'circular',
    icon,
    ...rest
  }: BadgeProps,
  ref: Ref<HTMLSpanElement>,
): BadgeState => ({
  appearance,
  color,
  size,
  shape,
  root: slot.always({ ...rest, ref }, { elementType: 'span' }),
  icon: slot.optional(icon, { elementType: 'span', defaultProps: { 'aria-hidden': true } }),
});
