import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface ProgressBarOwnProps {
  /** How much is done, from 0 to `max`. Without it, the bar only shows that something goes on. */
  value?: number;
  /** @default 1 */
  max?: number;
  /** Color never carries the meaning alone: also say it as text. @default 'brand' */
  color?: 'brand' | 'success' | 'warning' | 'danger';
  /** @default 'medium' */
  thickness?: 'medium' | 'large';
  /** The filled part. */
  bar?: Slot<'div'>;
}

/** Name it with `aria-label` or `aria-labelledby`. */
export type ProgressBarProps = ProgressBarOwnProps &
  Omit<ComponentPropsWithoutRef<'div'>, 'color' | 'children'>;

export interface ProgressBarState extends Required<
  Pick<ProgressBarOwnProps, 'color' | 'thickness'>
> {
  indeterminate: boolean;
  root: ResolvedSlot<'div'>;
  bar: ResolvedSlot<'div'>;
}
