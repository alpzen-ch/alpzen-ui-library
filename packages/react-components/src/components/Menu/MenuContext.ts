'use client';

import { createContext, useContext } from 'react';
import type { RefObject, SyntheticEvent } from 'react';
import type { Positioning } from '../shared/usePopover.js';

export type MenuOpenChangeEvent = SyntheticEvent | PointerEvent;

export interface MenuContextValue {
  open: boolean;
  /** Item that gets the focus when the menu opens. */
  focusOnOpenRef: RefObject<'first' | 'last'>;
  setOpen: (event: MenuOpenChangeEvent, open: boolean) => void;
  triggerRef: RefObject<HTMLElement | null>;
  triggerId: string;
  menuId: string;
  positioning: Positioning;
}

export const MenuContext = createContext<MenuContextValue | undefined>(undefined);

export const useMenuContext = (component: string): MenuContextValue => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error(`${component} has to be inside a Menu.`);
  }
  return context;
};
