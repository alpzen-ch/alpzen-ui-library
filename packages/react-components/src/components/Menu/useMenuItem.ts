'use client';

import type { MouseEvent, PointerEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { useMenuContext } from './MenuContext.js';
import type { MenuItemProps, MenuItemState } from './MenuItem.types.js';

const span = { elementType: 'span' } as const;

/** Behavior of the menu item, without styles. */
export const useMenuItem = (
  {
    icon,
    secondaryContent,
    color = 'neutral',
    disabled = false,
    persistOnClick = false,
    children,
    onClick,
    onPointerMove,
    ...native
  }: MenuItemProps,
  ref: Ref<HTMLButtonElement>,
): MenuItemState => {
  const { setOpen, triggerRef } = useMenuContext('MenuItem');
  return {
    color,
    disabled,
    root: slot.always(
      // eslint-disable-next-line react-hooks/refs -- only the click handler reads the trigger
      {
        type: 'button',
        role: 'menuitem',
        tabIndex: -1,
        'aria-disabled': disabled || undefined,
        ...native,
        ref,
        // Pointer and keyboard share one highlight.
        onPointerMove: (event: PointerEvent<HTMLButtonElement>) => {
          onPointerMove?.(event);
          if (event.pointerType === 'mouse' && !disabled) {
            event.currentTarget.focus({ preventScroll: true });
          }
        },
        onClick: (event: MouseEvent<HTMLButtonElement>) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
          if (!persistOnClick && !event.defaultPrevented) {
            triggerRef.current?.focus();
            setOpen(event, false);
          }
        },
      },
      { elementType: 'button' },
    ),
    icon: slot.optional(icon, { ...span, defaultProps: { 'aria-hidden': true } }),
    content: slot.always({ children }, span),
    secondaryContent: slot.optional(secondaryContent, span),
  };
};
