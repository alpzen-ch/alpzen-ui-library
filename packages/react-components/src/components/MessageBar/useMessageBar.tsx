'use client';

import type { MouseEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { Button } from '../Button/index.js';
import { Icon } from '../shared/Icon.js';
import type { MessageBarProps, MessageBarState } from './MessageBar.types.js';

/** Resolves the props of the message bar, without styles. */
export const useMessageBar = (
  {
    intent = 'info',
    title,
    icon,
    actions,
    onDismiss,
    dismissLabel = 'Dismiss',
    dismissButton,
    children,
    ...rest
  }: MessageBarProps,
  ref: Ref<HTMLDivElement>,
): MessageBarState => {
  const resolvedButton = slot.optional(onDismiss ? dismissButton : null, {
    elementType: Button,
    renderByDefault: true,
    defaultProps: {
      appearance: 'subtle',
      size: 'small',
      'aria-label': dismissLabel,
      icon: <Icon name="dismiss" />,
    },
  });
  return {
    intent,
    root: slot.always(
      // Screen readers announce it when it appears later.
      { role: intent === 'error' ? 'alert' : 'status', ...rest, ref },
      { elementType: 'div' },
    ),
    icon: slot.optional(icon, {
      elementType: 'span',
      renderByDefault: true,
      defaultProps: { 'aria-hidden': true, children: <Icon name={intent} /> },
    }),
    content: slot.always({ children }, { elementType: 'div' }),
    title: slot.optional(title, { elementType: 'div' }),
    actions: slot.optional(actions, { elementType: 'div' }),
    dismissButton: resolvedButton && {
      ...resolvedButton,
      onClick: (event: MouseEvent<HTMLButtonElement> & MouseEvent<HTMLAnchorElement>) => {
        resolvedButton.onClick?.(event);
        if (!event.defaultPrevented) {
          onDismiss?.();
        }
      },
    },
  };
};
