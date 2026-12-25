'use client';

import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/react-dom';
import type { Placement } from '@floating-ui/react-dom';
import type { CSSProperties, RefCallback, RefObject } from 'react';
import { useRef } from 'react';
import { useAlpzen } from '../../provider/index.js';
import { useIsomorphicLayoutEffect, useMergedRefs } from '../../utilities/index.js';

/** Side of the trigger, and the edge both have in common. Mirrored from right to left. */
export type Positioning =
  | 'above'
  | 'above-start'
  | 'above-end'
  | 'below'
  | 'below-start'
  | 'below-end'
  | 'before'
  | 'after';

const toPlacement = (positioning: Positioning, dir: 'ltr' | 'rtl'): Placement => {
  if (positioning === 'before' || positioning === 'after') {
    return (positioning === 'before') === (dir === 'ltr') ? 'left' : 'right';
  }
  return positioning.replace('above', 'top').replace('below', 'bottom') as Placement;
};

const distanceToEdge = 8;

interface PopoverOptions {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  positioning: Positioning;
}

interface Popover {
  /** Element that is shown. */
  popoverRef: RefObject<HTMLDivElement | null>;
  /** Goes to the `ref` of that element. */
  setPopover: RefCallback<HTMLDivElement>;
  popoverProps: { popover: 'manual'; style: CSSProperties };
}

/**
 * Shows an element above everything else, next to its anchor. The Popover API puts it in the
 * top layer, so it needs no portal and keeps the theme and text direction of its parent.
 */
export const usePopover = ({ open, anchorRef, positioning }: PopoverOptions): Popover => {
  const { dir } = useAlpzen();
  const popoverRef = useRef<HTMLDivElement>(null);

  // Before the position is calculated, because a hidden element has no size.
  useIsomorphicLayoutEffect(() => {
    const element = popoverRef.current;
    if (!open || !element) {
      return undefined;
    }
    // Test environments such as jsdom hide popovers, but cannot show them.
    if (!element.showPopover) {
      element.removeAttribute('popover');
      return undefined;
    }
    element.showPopover();
    return () => {
      if (element.isConnected) {
        element.hidePopover();
      }
    };
  }, [open]);

  const { refs, floatingStyles } = useFloating({
    open,
    strategy: 'fixed',
    placement: toPlacement(positioning, dir),
    // Leaves `transform` to the animation.
    transform: false,
    middleware: [
      offset(6),
      flip({ padding: distanceToEdge }),
      shift({ padding: distanceToEdge }),
      size({
        padding: distanceToEdge,
        apply: ({ availableHeight, elements }) => {
          elements.floating.style.maxHeight = `${Math.max(120, availableHeight)}px`;
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
  });
  const { setReference, setFloating } = refs;
  useIsomorphicLayoutEffect(() => {
    setReference(anchorRef.current);
  }, [anchorRef, setReference, open]);

  const setPopover = useMergedRefs<HTMLDivElement>(popoverRef, setFloating);
  return { popoverRef, setPopover, popoverProps: { popover: 'manual', style: floatingStyles } };
};
