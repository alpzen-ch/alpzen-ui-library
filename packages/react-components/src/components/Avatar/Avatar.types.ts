import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface AvatarOwnProps {
  /** Person or company. Provides the initials and the name for screen readers. */
  name?: string;
  /** Picture, for example `{ src: '/anna.jpg' }`. The initials show until it has loaded. */
  image?: Slot<'img'>;
  /** Replaces the initials made from `name`, or shows an icon. */
  initials?: Slot<'span'>;
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large' | 'extra-large';
  /** Use `rounded` for things that are not persons, such as companies. @default 'circular' */
  shape?: 'circular' | 'rounded';
  /** @default 'neutral' */
  color?: 'neutral' | 'brand';
}

export type AvatarProps = AvatarOwnProps &
  Omit<ComponentPropsWithoutRef<'span'>, 'color' | 'children'>;

export interface AvatarState extends Required<Pick<AvatarOwnProps, 'size' | 'shape' | 'color'>> {
  root: ResolvedSlot<'span'>;
  initials: ResolvedSlot<'span'> | undefined;
  image: ResolvedSlot<'img'> | undefined;
}
