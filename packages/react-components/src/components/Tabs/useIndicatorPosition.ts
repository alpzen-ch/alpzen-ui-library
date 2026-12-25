'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';

// React 18 warns about layout effects on the server.
const useIsomorphicLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** Keeps the indicator on top of the selected tab. */
export const useIndicatorPosition = (
  listRef: RefObject<HTMLElement | null>,
  indicatorRef: RefObject<HTMLElement | null>,
): void => {
  const placed = useRef(false);

  // Runs after every render, because any change of the tabs can move the selected one.
  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) {
      return;
    }

    const update = () => {
      const tab = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      const { style } = indicator;
      if (!tab) {
        style.opacity = '0';
        placed.current = false;
        return;
      }
      const animate = placed.current;
      if (!animate) {
        style.transition = 'none';
      }
      // Physical offsets, which are also correct in RTL.
      style.left = '0';
      style.top = '0';
      style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
      style.width = `${tab.offsetWidth}px`;
      style.height = `${tab.offsetHeight}px`;
      style.opacity = '1';
      if (!animate) {
        // Applies the first position before transitions are switched on.
        void indicator.offsetWidth;
        style.transition = '';
        placed.current = true;
      }
    };

    update();
    if (typeof ResizeObserver === 'undefined') {
      return;
    }
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab));
    return () => observer.disconnect();
  });
};
