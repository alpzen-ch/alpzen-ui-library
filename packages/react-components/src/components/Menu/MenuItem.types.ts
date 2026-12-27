import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface MenuItemOwnProps {
  /** Icon before the text. */
  icon?: Slot<'span'>;
  /** Text at the end, for example a keyboard shortcut. */
  secondaryContent?: Slot<'span'>;
  /** `danger` is for actions that delete something. @default 'neutral' */
  color?: 'neutral' | 'danger';
  /** Stays reachable with the keyboard. */
  disabled?: boolean;
  /** Keeps the menu open after a click. */
  persistOnClick?: boolean;
}

export type MenuItemProps = MenuItemOwnProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof MenuItemOwnProps>;

export interface MenuItemState extends Required<Pick<MenuItemOwnProps, 'color' | 'disabled'>> {
  root: ResolvedSlot<'button'>;
  icon: ResolvedSlot<'span'> | undefined;
  content: ResolvedSlot<'span'>;
  secondaryContent: ResolvedSlot<'span'> | undefined;
}
