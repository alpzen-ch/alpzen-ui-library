'use client';

import { useEffect } from 'react';
import type { RefObject } from 'react';

/** Calls the handler when the pointer is pressed outside of both elements. */
export const useOutsidePress = (
  firstRef: RefObject<HTMLElement | null>,
  secondRef: RefObject<HTMLElement | null>,
  onPress: (event: PointerEvent) => void,
): void => {
  useEffect(() => {
    const listener = (event: PointerEvent) => {
      const path = event.composedPath();
      if (![firstRef.current, secondRef.current].some((node) => node && path.includes(node))) {
        onPress(event);
      }
    };
    document.addEventListener('pointerdown', listener, true);
    return () => document.removeEventListener('pointerdown', listener, true);
  }, [firstRef, secondRef, onPress]);
};
