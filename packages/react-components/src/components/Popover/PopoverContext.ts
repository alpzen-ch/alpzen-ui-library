'use client';

import { createContext, useContext } from 'react';
import type { RefObject, SyntheticEvent } from 'react';
import type { Positioning } from '../shared/usePopover.js';

export type PopoverOpenChangeEvent = SyntheticEvent | PointerEvent;

export interface PopoverContextValue {
  open: boolean;
  setOpen: (event: PopoverOpenChangeEvent, open: boolean) => void;
  triggerRef: RefObject<HTMLElement | null>;
  surfaceId: string;
  positioning: Positioning;
}

export const PopoverContext = createContext<PopoverContextValue | undefined>(undefined);

export const usePopoverContext = (component: string): PopoverContextValue => {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error(`${component} has to be inside a Popover.`);
  }
  return context;
};
