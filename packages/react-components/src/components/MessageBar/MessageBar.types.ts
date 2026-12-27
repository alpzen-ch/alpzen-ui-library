import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';
import type { Button } from '../Button/index.js';

export interface MessageBarOwnProps {
  /** Color and icon. Never carries the meaning alone: the text has to say it too. @default 'info' */
  intent?: 'info' | 'success' | 'warning' | 'error';
  /** Short summary in bold before the message. */
  title?: Slot<'div'>;
  /** Replaces the icon of the intent. Pass `null` to remove it. */
  icon?: Slot<'span'>;
  /** Small `Button`s with the appearance `outline`, or a `Link`. */
  actions?: Slot<'div'>;
  /** Called by the dismiss button, which only shows with this handler. */
  onDismiss?: () => void;
  /** Accessible name of the dismiss button. @default 'Dismiss' */
  dismissLabel?: string;
  /** Changes the dismiss button. */
  dismissButton?: Slot<typeof Button>;
}

export type MessageBarProps = MessageBarOwnProps &
  Omit<ComponentPropsWithoutRef<'div'>, keyof MessageBarOwnProps>;

export interface MessageBarState extends Required<Pick<MessageBarOwnProps, 'intent'>> {
  root: ResolvedSlot<'div'>;
  icon: ResolvedSlot<'span'> | undefined;
  /** Holds the title and the text. */
  content: ResolvedSlot<'div'>;
  title: ResolvedSlot<'div'> | undefined;
  actions: ResolvedSlot<'div'> | undefined;
  dismissButton: ResolvedSlot<typeof Button> | undefined;
}
