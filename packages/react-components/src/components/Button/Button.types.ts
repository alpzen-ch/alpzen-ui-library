import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface ButtonOwnProps {
  /** Visual emphasis. @default 'secondary' */
  appearance?: 'secondary' | 'primary' | 'outline' | 'subtle' | 'transparent';
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** @default 'rounded' */
  shape?: 'rounded' | 'circular' | 'square';
  /** Icon next to the text. A button with only an icon needs an `aria-label`. */
  icon?: Slot<'span'>;
  /** @default 'before' */
  iconPosition?: 'before' | 'after';
  /** Disables the button and removes it from the tab order. @default false */
  disabled?: boolean;
  /** Disables the button but keeps it focusable, e.g. to explain why. @default false */
  disabledFocusable?: boolean;
}

export type ButtonProps = ButtonOwnProps &
  // `href?: never` reports links that are missing `as="a"`.
  (
    | ({ as?: 'button'; href?: never } & Omit<
        ComponentPropsWithoutRef<'button'>,
        keyof ButtonOwnProps
      >)
    | ({ as: 'a' } & Omit<ComponentPropsWithoutRef<'a'>, keyof ButtonOwnProps>)
  );

export type ButtonElement = HTMLButtonElement | HTMLAnchorElement;

export interface ButtonState extends Required<
  Pick<
    ButtonOwnProps,
    'appearance' | 'size' | 'shape' | 'iconPosition' | 'disabled' | 'disabledFocusable'
  >
> {
  iconOnly: boolean;
  root: ResolvedSlot<'button'>;
  icon: ResolvedSlot<'span'> | undefined;
}
