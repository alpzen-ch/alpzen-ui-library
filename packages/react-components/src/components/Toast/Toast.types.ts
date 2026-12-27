import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';
import type { Button } from '../Button/index.js';

export interface ToastOwnProps {
  /** Color and icon. Never carries the meaning alone: the title has to say it too. @default 'info' */
  intent?: 'info' | 'success' | 'warning' | 'error';
  /** What happened, in a few words. */
  title: Slot<'div'>;
  /** More about it, below the title. */
  body?: Slot<'div'>;
  /** Replaces the icon of the intent, for example with a `Spinner`. Pass `null` to remove it. */
  icon?: Slot<'span'>;
  /**
   * A small `Button`, such as "Undo". A click also dismisses the toast, unless its handler calls
   * `event.preventDefault()`.
   */
  action?: Slot<'div'>;
  /** Shown when the toast can be dismissed. Pass `null` to remove it. */
  dismissButton?: Slot<typeof Button>;
  /** Accessible name of the dismiss button. @default 'Dismiss' */
  dismissLabel?: string;
  /** Called by the dismiss button and after a click on the action. */
  onDismiss?: () => void;
}

export type ToastProps = ToastOwnProps &
  Omit<ComponentPropsWithoutRef<'div'>, keyof ToastOwnProps | 'children'>;

export interface ToastState extends Required<Pick<ToastOwnProps, 'intent'>> {
  root: ResolvedSlot<'div'>;
  icon: ResolvedSlot<'span'> | undefined;
  title: ResolvedSlot<'div'>;
  body: ResolvedSlot<'div'> | undefined;
  action: ResolvedSlot<'div'> | undefined;
  dismissButton: ResolvedSlot<typeof Button> | undefined;
}
