'use client';

import { useId } from 'react';
import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { SpinnerProps, SpinnerState } from './Spinner.types.js';

const circle = (
  <svg width="100%" height="100%" viewBox="0 0 16 16" fill="none" stroke="currentColor">
    <circle cx="8" cy="8" r="6.5" opacity="0.2" vectorEffect="non-scaling-stroke" />
    <path d="M8 1.5A6.5 6.5 0 0 1 14.5 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>
);

/** Resolves the props and the accessible name of the spinner, without styles. */
export const useSpinner = (
  {
    size = 'medium',
    color = 'brand',
    label,
    labelPosition = 'after',
    indicator,
    ...rest
  }: SpinnerProps,
  ref: Ref<HTMLSpanElement>,
): SpinnerState => {
  const generatedId = useId();
  const resolvedLabel = slot.optional(label, {
    elementType: 'span',
    defaultProps: { id: generatedId },
  });
  const name =
    rest['aria-label'] || rest['aria-labelledby']
      ? {}
      : resolvedLabel
        ? { 'aria-labelledby': resolvedLabel.id }
        : { 'aria-label': 'Loading' };

  return {
    size,
    color,
    labelPosition,
    root: slot.always({ role: 'progressbar', ...name, ...rest, ref }, { elementType: 'span' }),
    indicator: slot.always(indicator, {
      elementType: 'span',
      defaultProps: { 'aria-hidden': true, children: circle },
    }),
    label: resolvedLabel,
  };
};
