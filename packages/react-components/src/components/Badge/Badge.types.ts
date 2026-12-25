import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface BadgeOwnProps {
  /** @default 'tint' */
  appearance?: 'tint' | 'filled' | 'outline';
  /** Color never carries the meaning alone: always add a text. @default 'neutral' */
  color?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** @default 'circular' */
  shape?: 'circular' | 'rounded';
  /** Icon before the text. */
  icon?: Slot<'span'>;
}

export type BadgeProps = BadgeOwnProps & Omit<ComponentPropsWithoutRef<'span'>, 'color'>;

export interface BadgeState extends Required<Omit<BadgeOwnProps, 'icon'>> {
  root: ResolvedSlot<'span'>;
  icon: ResolvedSlot<'span'> | undefined;
}
