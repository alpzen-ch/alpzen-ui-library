'use client';

import type { MouseEvent, MouseEventHandler, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { ButtonElement, ButtonProps, ButtonState } from './Button.types.js';

const blockEvent = (event: MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

/** Behavior and accessibility of the button, without styles. */
export const useButton = (props: ButtonProps, ref: Ref<ButtonElement>): ButtonState => {
  const {
    appearance = 'secondary',
    size = 'medium',
    shape = 'rounded',
    icon,
    iconPosition = 'before',
    disabled = false,
    disabledFocusable = false,
    ...rest
  } = props;

  const isDisabled = disabled || disabledFocusable;
  const rootProps: Record<string, unknown> = { ...rest, ref };

  if (rest.as === 'a') {
    if (isDisabled) {
      // Links have no `disabled` attribute. Without `href` they are inert.
      rootProps.href = undefined;
      rootProps.role = rest.role ?? 'link';
      rootProps.tabIndex = disabledFocusable ? (rest.tabIndex ?? 0) : undefined;
    }
  } else {
    rootProps.type = rest.type ?? 'button';
    rootProps.disabled = disabled && !disabledFocusable;
  }

  if (isDisabled && (disabledFocusable || rest.as === 'a')) {
    rootProps['aria-disabled'] = true;
    rootProps.onClick = blockEvent satisfies MouseEventHandler;
  }

  const resolvedIcon = slot.optional(icon, {
    elementType: 'span',
    defaultProps: { 'aria-hidden': true },
  });

  return {
    appearance,
    size,
    shape,
    iconPosition,
    disabled,
    disabledFocusable,
    iconOnly: Boolean(resolvedIcon) && !rest.children,
    root: slot.always(rootProps, { elementType: 'button' }),
    icon: resolvedIcon,
  };
};
