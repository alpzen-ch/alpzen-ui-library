'use client';

import { useCallback, useMemo, useRef } from 'react';
import type { KeyboardEvent, Ref, SyntheticEvent } from 'react';
import { useAlpzen } from '../../provider/index.js';
import { slot, useControllableState, useMergedRefs } from '../../utilities/index.js';
import type { TabListProps, TabListState } from './Tabs.types.js';
import { useIndicatorPosition } from './useIndicatorPosition.js';

/** Behavior and accessibility of the tab list, without styles. */
export const useTabList = (
  {
    appearance = 'underline',
    size = 'medium',
    vertical = false,
    selectedValue: controlledValue,
    defaultSelectedValue,
    onTabSelect,
    selectTabOnFocus = false,
    indicator,
    onKeyDown,
    ...rest
  }: TabListProps,
  ref: Ref<HTMLDivElement>,
): TabListState => {
  const { dir } = useAlpzen();
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const [selectedValue, setSelectedValue] = useControllableState<string | undefined>({
    value: controlledValue,
    defaultValue: defaultSelectedValue,
  });
  useIndicatorPosition(listRef, indicatorRef);

  const selectTab = useCallback(
    (event: SyntheticEvent, value: string) => {
      if (value !== selectedValue) {
        setSelectedValue(value);
        onTabSelect?.(event, { value });
      }
    },
    [selectedValue, setSelectedValue, onTabSelect],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }
    const tabs = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')];
    const index = tabs.indexOf(document.activeElement as HTMLElement);
    if (index < 0) {
      return;
    }
    const [previous, next] = vertical
      ? ['ArrowUp', 'ArrowDown']
      : dir === 'rtl'
        ? ['ArrowRight', 'ArrowLeft']
        : ['ArrowLeft', 'ArrowRight'];
    const target = {
      [previous!]: index - 1,
      [next!]: (index + 1) % tabs.length,
      Home: 0,
      End: -1,
    }[event.key];
    if (target !== undefined) {
      event.preventDefault();
      tabs.at(target)?.focus();
    }
  };

  const context = useMemo(
    () => ({ appearance, size, vertical, selectTabOnFocus, selectedValue, selectTab }),
    [appearance, size, vertical, selectTabOnFocus, selectedValue, selectTab],
  );
  const mergedRef = useMergedRefs(ref, listRef);
  const mergedIndicatorRef = useMergedRefs(indicatorRef);

  return {
    appearance,
    size,
    vertical,
    context,
    root: slot.always(
      {
        role: 'tablist',
        'aria-orientation': vertical ? 'vertical' : 'horizontal',
        ...rest,
        ref: mergedRef,
        onKeyDown: handleKeyDown,
      },
      { elementType: 'div' },
    ),
    indicator: slot.optional(indicator, {
      elementType: 'span',
      renderByDefault: true,
      defaultProps: { 'aria-hidden': true, ref: mergedIndicatorRef },
    }),
  };
};
