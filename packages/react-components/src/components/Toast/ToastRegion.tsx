'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { FocusEvent, ReactElement, RefObject } from 'react';
import { tokens } from '../../theme/index.js';
import { useIsomorphicLayoutEffect } from '../../utilities/index.js';
import { appear } from '../shared/floatingStyles.js';
import { Toast } from './Toast.js';
import type { ToastOptions } from './ToastContext.js';

export const toastRegionClassNames = { root: 'alp-ToastRegion' };

export type ToastPosition =
  'top-start' | 'top' | 'top-end' | 'bottom-start' | 'bottom' | 'bottom-end';

export interface ToastEntry {
  id: string;
  /** 0 when the toast stays. */
  timeout: number;
  props: Omit<ToastOptions, 'id' | 'timeout'>;
}

const useStyles = makeStyles({
  // Only the toasts receive clicks, not the space between them.
  region: {
    position: 'fixed',
    top: 'auto',
    bottom: 'auto',
    insetInlineStart: 'auto',
    insetInlineEnd: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingS,
    boxSizing: 'border-box',
    width: `min(360px, calc(100% - 2 * ${tokens.spacingL}))`,
    margin: 0,
    padding: 0,
    overflow: 'visible',
    color: 'inherit',
    backgroundColor: 'transparent',
    borderTopStyle: 'none',
    borderRightStyle: 'none',
    borderBottomStyle: 'none',
    borderLeftStyle: 'none',
    pointerEvents: 'none',
  },
  top: { top: tokens.spacingL },
  bottom: { bottom: tokens.spacingL },
  start: { insetInlineStart: tokens.spacingL },
  end: { insetInlineEnd: tokens.spacingL },
  center: { left: '50%', transform: 'translateX(-50%)' },
  item: { pointerEvents: 'auto' },
  fromTop: appear({ transform: 'translateY(-8px)' }),
  fromBottom: appear({ transform: 'translateY(8px)' }),
});

const subscribeToVisibility = (listener: () => void) => {
  document.addEventListener('visibilitychange', listener);
  return () => document.removeEventListener('visibilitychange', listener);
};
const useIsPageHidden = () =>
  useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false,
  );

/** Calls `onTimeout` after the time of the toast, not counting pauses. */
const useToastTimer = (toast: ToastEntry, paused: boolean, onTimeout: () => void) => {
  const remaining = useRef(0);
  const callback = useRef(onTimeout);
  useEffect(() => {
    callback.current = onTimeout;
  });
  // A replaced toast is a new object, and starts again.
  useEffect(() => {
    remaining.current = toast.timeout;
  }, [toast]);
  useEffect(() => {
    if (paused || toast.timeout <= 0) {
      return undefined;
    }
    const start = Date.now();
    const timer = setTimeout(() => callback.current(), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - start;
    };
  }, [toast, paused]);
};

interface ToastItemProps {
  toast: ToastEntry;
  paused: boolean;
  className: string;
  dismissLabel: string | undefined;
  onDismiss: () => void;
  onHoverChange: (hovered: boolean) => void;
  onFocusChange: (focused: boolean) => void;
}

const ToastItem = ({
  toast,
  paused,
  className,
  dismissLabel,
  onDismiss,
  onHoverChange,
  onFocusChange,
}: ToastItemProps) => {
  useToastTimer(toast, paused, onDismiss);
  return (
    <div
      data-toast-id={toast.id}
      className={className}
      // Read as a whole, also when it is replaced.
      aria-atomic
      aria-live={toast.props.intent === 'error' ? 'assertive' : 'polite'}
      // Not `onPointerEnter`: a toast can also move under a resting pointer.
      onPointerMove={() => onHoverChange(true)}
      onPointerLeave={() => onHoverChange(false)}
      onFocus={() => onFocusChange(true)}
      onBlur={() => onFocusChange(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.defaultPrevented) {
          // Only dismisses the toast, not the dialog around it.
          event.preventDefault();
          event.stopPropagation();
          onDismiss();
        }
      }}
    >
      <Toast {...toast.props} dismissLabel={dismissLabel} onDismiss={onDismiss} />
    </div>
  );
};

interface ToastRegionProps {
  toasts: readonly ToastEntry[];
  position: ToastPosition;
  label: string;
  dismissLabel: string | undefined;
  regionRef: RefObject<HTMLDivElement | null>;
  onDismiss: (id: string) => void;
  onFocus: (event: FocusEvent<HTMLElement>) => void;
}

/** Always in the page, because screen readers only announce changes of regions they know. */
export const ToastRegion = ({
  toasts,
  position,
  label,
  dismissLabel,
  regionRef,
  onDismiss,
  onFocus,
}: ToastRegionProps): ReactElement => {
  const styles = useStyles();
  const isPageHidden = useIsPageHidden();
  // Ids rather than booleans: a toast that is removed sends no event, but also pauses nothing.
  const [hovered, setHovered] = useState<string>();
  const [focused, setFocused] = useState<string>();
  const paused = isPageHidden || toasts.some(({ id }) => id === hovered || id === focused);

  useIsomorphicLayoutEffect(() => {
    const region = regionRef.current;
    // Test environments such as jsdom hide popovers, but cannot show them.
    if (region?.showPopover) {
      region.showPopover();
    } else {
      region?.removeAttribute('popover');
    }
  }, [regionRef]);

  const [side, align = 'center'] = position.split('-') as [
    'top' | 'bottom',
    'start' | 'end' | undefined,
  ];
  // The newest toast is next to the edge of the window.
  const ordered = side === 'top' ? [...toasts].reverse() : toasts;

  return (
    <div
      ref={regionRef}
      // In the top layer, so that it needs no portal and no z-index.
      popover="manual"
      role="region"
      aria-label={label}
      aria-live="polite"
      aria-relevant="additions text"
      className={mergeClasses(
        toastRegionClassNames.root,
        styles.region,
        styles[side],
        styles[align],
      )}
      onFocus={onFocus}
    >
      {ordered.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          paused={paused}
          dismissLabel={dismissLabel}
          className={mergeClasses(styles.item, side === 'top' ? styles.fromTop : styles.fromBottom)}
          onDismiss={() => onDismiss(toast.id)}
          onHoverChange={(next) => setHovered(next ? toast.id : undefined)}
          onFocusChange={(next) => setFocused(next ? toast.id : undefined)}
        />
      ))}
    </div>
  );
};
