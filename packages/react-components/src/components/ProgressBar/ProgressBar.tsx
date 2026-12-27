'use client';

import { forwardRef } from 'react';
import type { ProgressBarProps } from './ProgressBar.types.js';
import { renderProgressBar } from './renderProgressBar.js';
import { useProgressBar } from './useProgressBar.js';
import { useProgressBarStyles } from './useProgressBarStyles.js';

/** Shows how much of something longer is done, such as an upload. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  function ProgressBar(props, ref) {
    return renderProgressBar(useProgressBarStyles(useProgressBar(props, ref)));
  },
);
