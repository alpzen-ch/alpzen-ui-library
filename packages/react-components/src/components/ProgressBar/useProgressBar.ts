import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { ProgressBarProps, ProgressBarState } from './ProgressBar.types.js';

/** Resolves the props and the accessible value of the progress bar, without styles. */
export const useProgressBar = (
  { value, max = 1, color = 'brand', thickness = 'medium', bar, ...rest }: ProgressBarProps,
  ref: Ref<HTMLDivElement>,
): ProgressBarState => {
  const current = value === undefined ? undefined : Math.min(Math.max(value, 0), max);
  const width = current === undefined ? undefined : `${max > 0 ? (current / max) * 100 : 0}%`;
  return {
    color,
    thickness,
    indeterminate: current === undefined,
    root: slot.always(
      {
        role: 'progressbar',
        'aria-label': rest['aria-labelledby'] ? undefined : 'Loading',
        'aria-valuemin': current === undefined ? undefined : 0,
        'aria-valuemax': current === undefined ? undefined : max,
        'aria-valuenow': current,
        ...rest,
        ref,
      },
      { elementType: 'div' },
    ),
    bar: slot.always(bar, { elementType: 'div', defaultProps: { style: { width } } }),
  };
};
