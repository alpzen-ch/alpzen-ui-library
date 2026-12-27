'use client';

import { useId, useMemo, useRef } from 'react';
import type { MouseEvent, ReactElement, ReactNode } from 'react';
import { useControllableState, useTriggerElement } from '../../utilities/index.js';
import type { Positioning } from '../shared/usePopover.js';
import { PopoverContext, usePopoverContext } from './PopoverContext.js';
import type { PopoverContextValue, PopoverOpenChangeEvent } from './PopoverContext.js';

export interface PopoverOnOpenChangeData {
  open: boolean;
}

export interface PopoverProps {
  /** A `PopoverTrigger` and a `PopoverSurface`. */
  children: ReactNode;
  /** Whether the popover is open, if you keep the state yourself. */
  open?: boolean;
  /** Whether the popover is open at the start, if it keeps its own state. */
  defaultOpen?: boolean;
  /** Called when the popover wants to open or close. The new state is in `data.open`. */
  onOpenChange?: (event: PopoverOpenChangeEvent, data: PopoverOnOpenChangeData) => void;
  /** @default 'below-start' */
  positioning?: Positioning;
}

/**
 * Small area next to a button, for example with filters. The page stays usable. For a list of
 * actions use `Menu`, for a short explanation `Tooltip`.
 */
export const Popover = ({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  positioning = 'below-start',
}: PopoverProps): ReactElement => {
  const surfaceId = `${useId()}surface`;
  const triggerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
  });
  const context = useMemo<PopoverContextValue>(
    () => ({
      open,
      setOpen: (event, next) => {
        setOpen(next);
        onOpenChange?.(event, { open: next });
      },
      triggerRef,
      surfaceId,
      positioning,
    }),
    [open, setOpen, onOpenChange, surfaceId, positioning],
  );
  return <PopoverContext.Provider value={context}>{children}</PopoverContext.Provider>;
};

export interface PopoverTriggerProps {
  /** One element that can have a `ref`, such as a `Button`. */
  children: ReactElement;
}

/** Opens and closes the popover when its child is clicked. */
export const PopoverTrigger = ({ children }: PopoverTriggerProps): ReactElement => {
  const { open, setOpen, triggerRef, surfaceId } = usePopoverContext('PopoverTrigger');
  return useTriggerElement(
    children,
    {
      'aria-haspopup': 'dialog',
      'aria-expanded': open,
      'aria-controls': open ? surfaceId : undefined,
      onClick: (event: MouseEvent) => setOpen(event, !open),
    },
    triggerRef,
  );
};

PopoverTrigger.isTrigger = true;
