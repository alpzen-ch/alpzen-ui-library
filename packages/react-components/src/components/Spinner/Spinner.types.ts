import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface SpinnerOwnProps {
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** Use `inherit` on a colored fill, such as in a primary button. @default 'brand' */
  color?: 'brand' | 'inherit';
  /** Visible text that says what is loading. Without it, set `aria-label`. */
  label?: Slot<'span'>;
  /** @default 'after' */
  labelPosition?: 'after' | 'below';
  /** The turning circle. */
  indicator?: Slot<'span'>;
}

export type SpinnerProps = SpinnerOwnProps &
  Omit<ComponentPropsWithoutRef<'span'>, 'color' | 'children'>;

export interface SpinnerState extends Required<
  Pick<SpinnerOwnProps, 'size' | 'color' | 'labelPosition'>
> {
  root: ResolvedSlot<'span'>;
  indicator: ResolvedSlot<'span'>;
  label: ResolvedSlot<'span'> | undefined;
}
