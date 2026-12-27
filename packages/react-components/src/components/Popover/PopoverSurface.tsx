'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef, useCallback } from 'react';
import type { ComponentPropsWithoutRef, ForwardedRef } from 'react';
import { tokens, typography } from '../../theme/index.js';
import { useIsomorphicLayoutEffect, useMergedRefs } from '../../utilities/index.js';
import { appear, floatingSurface, popoverReset } from '../shared/floatingStyles.js';
import { focusableSelector } from '../shared/focusable.js';
import { useOutsidePress } from '../shared/useOutsidePress.js';
import { usePopover } from '../shared/usePopover.js';
import { usePopoverContext } from './PopoverContext.js';

export const popoverSurfaceClassNames = { root: 'alp-PopoverSurface' };

/** Name it with `aria-label` or `aria-labelledby`. Otherwise it has the name of the trigger. */
export type PopoverSurfaceProps = ComponentPropsWithoutRef<'div'>;

const useStyles = makeStyles({
  // No `display`, which would also show a closed popover.
  root: {
    ...popoverReset,
    ...floatingSurface,
    ...typography.body,
    maxWidth: `min(400px, calc(100vw - 2 * ${tokens.spacingS}))`,
    padding: tokens.spacingL,
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    whiteSpace: 'normal',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: tokens.elevationPopover,
    outlineStyle: 'none',
    ...appear({ transform: 'translateY(-4px)' }),
  },
});

/** Content of the popover. The first field or button gets the focus. */
export const PopoverSurface = forwardRef<HTMLDivElement, PopoverSurfaceProps>(
  function PopoverSurface(props, ref) {
    return usePopoverContext('PopoverSurface').open ? (
      <OpenSurface {...props} surfaceRef={ref} />
    ) : null;
  },
);

const OpenSurface = ({
  className,
  style,
  onKeyDown,
  onBlur,
  surfaceRef: forwardedRef,
  ...rest
}: PopoverSurfaceProps & { surfaceRef: ForwardedRef<HTMLDivElement> }) => {
  const styles = useStyles();
  const { setOpen, triggerRef, surfaceId, positioning } = usePopoverContext('PopoverSurface');
  const { popoverRef, setPopover, popoverProps } = usePopover({
    open: true,
    anchorRef: triggerRef,
    positioning,
  });
  const ref = useMergedRefs(forwardedRef, setPopover);

  const hasLabel = Boolean(rest['aria-label'] ?? rest['aria-labelledby']);
  useIsomorphicLayoutEffect(() => {
    const trigger = triggerRef.current;
    if (!hasLabel && trigger) {
      const name = trigger.getAttribute('aria-label') ?? trigger.textContent;
      popoverRef.current?.setAttribute('aria-label', name ?? '');
    }
  }, [hasLabel, popoverRef, triggerRef]);

  useIsomorphicLayoutEffect(() => {
    const surface = popoverRef.current;
    const target =
      surface?.querySelector<HTMLElement>('[data-autofocus]') ??
      surface?.querySelector<HTMLElement>(focusableSelector) ??
      surface;
    target?.focus({ preventScroll: true });
  }, [popoverRef]);

  useOutsidePress(
    popoverRef,
    triggerRef,
    useCallback((event) => setOpen(event, false), [setOpen]),
  );

  return (
    <div
      role="dialog"
      id={surfaceId}
      tabIndex={-1}
      {...rest}
      {...popoverProps}
      ref={ref}
      className={mergeClasses(popoverSurfaceClassNames.root, styles.root, className)}
      style={{ ...popoverProps.style, ...style }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === 'Escape' && !event.defaultPrevented) {
          // Only closes the popover, not the dialog around it.
          event.preventDefault();
          event.stopPropagation();
          triggerRef.current?.focus();
          setOpen(event, false);
        }
      }}
      onBlur={(event) => {
        onBlur?.(event);
        // Closes when the keyboard leaves it. Without a target, only the window lost the focus.
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next) && !triggerRef.current?.contains(next)) {
          setOpen(event, false);
        }
      }}
    />
  );
};
