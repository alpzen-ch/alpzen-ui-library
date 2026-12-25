'use client';

import { useContext } from 'react';
import type { FocusEvent, MouseEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { TabListContext } from './TabListContext.js';
import type { TabProps, TabState } from './Tabs.types.js';

/** Behavior and accessibility of the tab, without styles. */
export const useTab = (
  { value, icon, disabled = false, onClick, onFocus, ...rest }: TabProps,
  ref: Ref<HTMLButtonElement>,
): TabState => {
  const { appearance, size, vertical, selectTabOnFocus, selectedValue, selectTab } =
    useContext(TabListContext);
  const selected = value === selectedValue;

  return {
    appearance,
    size,
    vertical,
    selected,
    disabled,
    root: slot.always(
      {
        type: 'button',
        role: 'tab',
        'aria-selected': selected,
        // Stays focusable with the arrow keys, so that everyone can discover the tab.
        'aria-disabled': disabled || undefined,
        // Only one tab is in the tab order. The arrow keys reach the others.
        tabIndex: selected || selectedValue === undefined ? 0 : -1,
        ...rest,
        ref,
        onClick: (event: MouseEvent<HTMLButtonElement>) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          onClick?.(event);
          if (!event.defaultPrevented) {
            selectTab(event, value);
          }
        },
        onFocus: (event: FocusEvent<HTMLButtonElement>) => {
          onFocus?.(event);
          if (selectTabOnFocus && !disabled) {
            selectTab(event, value);
          }
        },
      },
      { elementType: 'button' },
    ),
    icon: slot.optional(icon, { elementType: 'span', defaultProps: { 'aria-hidden': true } }),
  };
};
