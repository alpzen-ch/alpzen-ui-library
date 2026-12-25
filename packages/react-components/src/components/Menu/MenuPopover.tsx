'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef, useEffect, useRef } from 'react';
import type { ComponentPropsWithoutRef, KeyboardEvent } from 'react';
import { tokens } from '../../theme/index.js';
import { useIsomorphicLayoutEffect, useMergedRefs } from '../../utilities/index.js';
import { appear, floatingSurface, popoverReset } from '../shared/floatingStyles.js';
import { usePopover } from '../shared/usePopover.js';
import { useMenuContext } from './MenuContext.js';

export const menuPopoverClassNames = { root: 'alp-MenuPopover' };

export type MenuPopoverProps = ComponentPropsWithoutRef<'div'>;

const useStyles = makeStyles({
  // No `display`, which would also show a closed popover.
  root: {
    ...popoverReset,
    ...floatingSurface,
    minWidth: '160px',
    maxWidth: '320px',
    padding: tokens.spacingXS,
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    whiteSpace: 'normal',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: tokens.elevationDropdown,
    outlineStyle: 'none',
    ...appear({ transform: 'translateY(-4px)' }),
    // Keeps the texts in line when only some items have an icon.
    ':has(.alp-MenuItem__icon) .alp-MenuItem:not(:has(.alp-MenuItem__icon))': {
      paddingInlineStart: `calc(${tokens.controlPaddingSmall} + ${tokens.iconSizeMedium} + ${tokens.spacingS})`,
    },
  },
});

const getItems = (menu: HTMLElement) => [
  ...menu.querySelectorAll<HTMLElement>('[role=menuitem]:not([aria-disabled=true])'),
];

/** List of `MenuItem`s, optionally in `MenuGroup`s. */
export const MenuPopover = forwardRef<HTMLDivElement, MenuPopoverProps>(
  function MenuPopover(props, ref) {
    return useMenuContext('MenuPopover').open ? <OpenMenu {...props} popoverRef={ref} /> : null;
  },
);

const OpenMenu = ({
  className,
  style,
  onKeyDown,
  popoverRef: forwardedRef,
  ...rest
}: MenuPopoverProps & { popoverRef: React.ForwardedRef<HTMLDivElement> }) => {
  const styles = useStyles();
  const { setOpen, focusOnOpenRef, triggerRef, menuId, positioning } =
    useMenuContext('MenuPopover');
  const { popoverRef, setPopover, popoverProps } = usePopover({
    open: true,
    anchorRef: triggerRef,
    positioning,
  });
  const ref = useMergedRefs(forwardedRef, setPopover);
  const typed = useRef({ text: '', time: 0 });

  // The trigger can have its own id, which is only known after rendering.
  const hasLabel = Boolean(rest['aria-label'] ?? rest['aria-labelledby']);
  useIsomorphicLayoutEffect(() => {
    if (!hasLabel && triggerRef.current) {
      popoverRef.current?.setAttribute('aria-labelledby', triggerRef.current.id);
    }
  }, [hasLabel, popoverRef, triggerRef]);

  useIsomorphicLayoutEffect(() => {
    const items = popoverRef.current ? getItems(popoverRef.current) : [];
    const item = focusOnOpenRef.current === 'last' ? items.at(-1) : items[0];
    (item ?? popoverRef.current)?.focus({ preventScroll: true });
  }, [popoverRef, focusOnOpenRef]);

  useEffect(() => {
    const listener = (event: PointerEvent) => {
      const path = event.composedPath();
      if (![popoverRef.current, triggerRef.current].some((node) => node && path.includes(node))) {
        setOpen(event, false);
      }
    };
    document.addEventListener('pointerdown', listener, true);
    return () => document.removeEventListener('pointerdown', listener, true);
  }, [popoverRef, triggerRef, setOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if (event.key === 'Escape' || event.key === 'Tab') {
      if (event.key === 'Escape') {
        // Only closes the menu, not the dialog around it.
        event.preventDefault();
        event.stopPropagation();
      }
      // With Tab, the browser continues from the trigger.
      triggerRef.current?.focus();
      setOpen(event, false);
      return;
    }

    const items = getItems(event.currentTarget);
    const current = items.findIndex((item) => item === document.activeElement);
    let next: HTMLElement | undefined;
    if (event.key === 'ArrowDown') {
      next = items[(current + 1) % items.length];
    } else if (event.key === 'ArrowUp') {
      next = items.at(current <= 0 ? -1 : current - 1);
    } else if (event.key === 'Home') {
      next = items[0];
    } else if (event.key === 'End') {
      next = items.at(-1);
    } else if (
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      (event.key !== ' ' || (typed.current.text && event.timeStamp - typed.current.time < 500))
    ) {
      // Typing jumps to the item that starts with the text.
      const continues = event.timeStamp - typed.current.time < 500;
      const text = (continues ? typed.current.text : '') + event.key.toLowerCase();
      typed.current = { text, time: event.timeStamp };
      const start = text.length === 1 ? current + 1 : Math.max(current, 0);
      next = [...items.slice(start), ...items.slice(0, start)].find((item) =>
        (item.querySelector('.alp-MenuItem__content') ?? item).textContent
          ?.trim()
          .toLowerCase()
          .startsWith(text),
      );
    } else {
      return;
    }
    event.preventDefault();
    next?.focus();
  };

  return (
    <div
      role="menu"
      id={menuId}
      tabIndex={-1}
      {...rest}
      {...popoverProps}
      ref={ref}
      className={mergeClasses(menuPopoverClassNames.root, styles.root, className)}
      style={{ ...popoverProps.style, ...style }}
      onKeyDown={handleKeyDown}
    />
  );
};
