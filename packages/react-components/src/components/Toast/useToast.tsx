'use client';

import type { MouseEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { Button } from '../Button/index.js';
import { Icon } from '../shared/Icon.js';
import type { ToastProps, ToastState } from './Toast.types.js';

/** Runs the handler of the slot first. It can keep the toast with `event.preventDefault()`. */
const withDismiss =
  (handler: ((event: MouseEvent<never>) => void) | undefined, onDismiss?: () => void) =>
  (event: MouseEvent<HTMLElement>) => {
    handler?.(event as MouseEvent<never>);
    if (!event.defaultPrevented) {
      onDismiss?.();
    }
  };

/** Resolves the props of the toast, without styles. */
export const useToast = (
  {
    intent = 'info',
    title,
    body,
    icon,
    action,
    dismissButton,
    dismissLabel = 'Dismiss',
    onDismiss,
    ...rest
  }: ToastProps,
  ref: Ref<HTMLDivElement>,
): ToastState => {
  const resolvedAction = slot.optional(action, { elementType: 'div' });
  const resolvedButton = slot.optional(dismissButton, {
    elementType: Button,
    renderByDefault: Boolean(onDismiss),
    defaultProps: {
      appearance: 'subtle',
      size: 'small',
      'aria-label': dismissLabel,
      icon: <Icon name="dismiss" />,
    },
  });

  return {
    intent,
    root: slot.always({ ...rest, ref }, { elementType: 'div' }),
    icon: slot.optional(icon, {
      elementType: 'span',
      renderByDefault: true,
      defaultProps: { 'aria-hidden': true, children: <Icon name={intent} /> },
    }),
    title: slot.always(title, { elementType: 'div' }),
    body: slot.optional(body, { elementType: 'div' }),
    action: resolvedAction && {
      ...resolvedAction,
      onClick: (event: MouseEvent<HTMLDivElement>) => {
        // Not for a click next to the button.
        if (event.target === event.currentTarget) {
          resolvedAction.onClick?.(event);
        } else {
          withDismiss(resolvedAction.onClick, onDismiss)(event);
        }
      },
    },
    dismissButton: resolvedButton && {
      ...resolvedButton,
      onClick: withDismiss(resolvedButton.onClick, onDismiss),
    },
  };
};
