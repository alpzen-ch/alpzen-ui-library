'use client';

import { useId, useMemo, useRef } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { useControllableState, useTriggerElement } from '../../utilities/index.js';
import type { Positioning } from '../shared/usePopover.js';
import { MenuContext, useMenuContext } from './MenuContext.js';
import type { MenuContextValue, MenuOpenChangeEvent } from './MenuContext.js';

export interface MenuOnOpenChangeData {
  open: boolean;
}

export interface MenuProps {
  /** A `MenuTrigger` and a `MenuPopover`. */
  children: ReactNode;
  /** Whether the menu is open, if you keep the state yourself. */
  open?: boolean;
  /** Whether the menu is open at the start, if it keeps its own state. */
  defaultOpen?: boolean;
  /** Called when the menu wants to open or close. The new state is in `data.open`. */
  onOpenChange?: (event: MenuOpenChangeEvent, data: MenuOnOpenChangeData) => void;
  /** @default 'below-start' */
  positioning?: Positioning;
}

/** Actions that open from a button. */
export const Menu = ({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  positioning = 'below-start',
}: MenuProps): ReactElement => {
  const id = useId();
  const triggerRef = useRef<HTMLElement>(null);
  const focusOnOpenRef = useRef<'first' | 'last'>('first');
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
  });

  const context = useMemo<MenuContextValue>(
    () => ({
      open,
      focusOnOpenRef,
      setOpen: (event, next) => {
        setOpen(next);
        onOpenChange?.(event, { open: next });
      },
      triggerRef,
      triggerId: `${id}trigger`,
      menuId: `${id}menu`,
      positioning,
    }),
    [open, setOpen, onOpenChange, id, positioning],
  );
  return <MenuContext.Provider value={context}>{children}</MenuContext.Provider>;
};

export interface MenuTriggerProps {
  /** One element that can have a `ref`, such as a `Button`. */
  children: ReactElement;
}

/** Opens the menu with a click or the arrow keys. */
export const MenuTrigger = ({ children }: MenuTriggerProps): ReactElement => {
  const { open, setOpen, focusOnOpenRef, triggerRef, triggerId, menuId } =
    useMenuContext('MenuTrigger');
  return useTriggerElement(
    children,
    {
      id: triggerId,
      'aria-haspopup': 'menu',
      'aria-expanded': open,
      'aria-controls': open ? menuId : undefined,
      onClick: (event: React.MouseEvent) => {
        focusOnOpenRef.current = 'first';
        setOpen(event, !open);
      },
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          focusOnOpenRef.current = event.key === 'ArrowDown' ? 'first' : 'last';
          setOpen(event, true);
        }
      },
    },
    triggerRef,
  );
};

MenuTrigger.isTrigger = true;
