'use client';

import { useMemo, useRef, useState } from 'react';
import type { FocusEvent, ReactElement, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTopModal } from '../shared/modalStack.js';
import { ToastContext } from './ToastContext.js';
import type { ToastController } from './ToastContext.js';
import { ToastRegion } from './ToastRegion.js';
import type { ToastEntry, ToastPosition } from './ToastRegion.js';

export interface ToastProviderProps {
  /** The app, or the part of it that shows toasts. */
  children: ReactNode;
  /** @default 'bottom-end' */
  position?: ToastPosition;
  /** How many toasts are visible. Older ones wait until there is space again. @default 3 */
  limit?: number;
  /** Name of the area with the toasts, for screen readers. @default 'Notifications' */
  label?: string;
  /** Accessible name of the dismiss buttons. @default 'Dismiss' */
  dismissLabel?: string;
}

/** Shows the toasts of all components inside. Place it once, inside the `AlpzenProvider`. */
export const ToastProvider = ({
  children,
  position = 'bottom-end',
  limit = 3,
  label = 'Notifications',
  dismissLabel,
}: ToastProviderProps): ReactElement => {
  const [toasts, setToasts] = useState<readonly ToastEntry[]>([]);
  const lastId = useRef(0);
  const regionRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<Element>(null);
  const modal = useTopModal();

  const controller = useMemo<ToastController>(() => {
    /** Keeps the keyboard user in place: next toast, or where the focus came from. */
    const moveFocusFrom = (toast: Element | null | undefined) => {
      const active = document.activeElement;
      if (!toast?.contains(active) || !(active instanceof HTMLElement)) {
        return;
      }
      const next = [toast.nextElementSibling, toast.previousElementSibling]
        .map((sibling) => sibling?.querySelector<HTMLElement>('button:not(:disabled), a[href]'))
        .find(Boolean);
      const target = toast === regionRef.current ? undefined : next;
      const fallback = previousFocus.current;
      active.blur();
      if (target) {
        target.focus();
      } else if (fallback instanceof HTMLElement && fallback.isConnected) {
        fallback.focus();
      }
    };

    return {
      showToast: ({ id: ownId, timeout, ...props }) => {
        const id = ownId ?? `toast-${++lastId.current}`;
        const stays = props.intent === 'error' || Boolean(props.action);
        const entry: ToastEntry = { id, timeout: timeout ?? (stays ? 0 : 5000), props };
        setToasts((current) =>
          current.some((toast) => toast.id === id)
            ? current.map((toast) => (toast.id === id ? entry : toast))
            : [...current, entry],
        );
        return id;
      },
      dismissToast: (id) => {
        const items = [...(regionRef.current?.children ?? [])];
        moveFocusFrom(items.find((item) => item.getAttribute('data-toast-id') === id));
        setToasts((current) => current.filter((toast) => toast.id !== id));
      },
      dismissAllToasts: () => {
        moveFocusFrom(regionRef.current);
        setToasts([]);
      },
    };
  }, []);

  const region = (
    <ToastRegion
      toasts={toasts.slice(-limit)}
      position={position}
      label={label}
      dismissLabel={dismissLabel}
      regionRef={regionRef}
      onDismiss={controller.dismissToast}
      onFocus={(event: FocusEvent<HTMLElement>) => {
        const from = event.relatedTarget;
        if (from && !event.currentTarget.contains(from)) {
          previousFocus.current = from;
        }
      }}
    />
  );

  return (
    <ToastContext.Provider value={controller}>
      {children}
      {/* Outside of an open dialog, the toasts would be behind it and could not be clicked. */}
      {modal ? createPortal(region, modal) : region}
    </ToastContext.Provider>
  );
};
