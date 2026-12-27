'use client';

import { forwardRef } from 'react';
import { renderSpinner } from './renderSpinner.js';
import type { SpinnerProps } from './Spinner.types.js';
import { useSpinner } from './useSpinner.js';
import { useSpinnerStyles } from './useSpinnerStyles.js';

/** Shows that something is going on, such as saving. For content that loads, use `Skeleton`. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(props, ref) {
  return renderSpinner(useSpinnerStyles(useSpinner(props, ref)));
});
