'use client';

import { createContext, useContext } from 'react';
import type { ToastProps } from './Toast.types.js';

export interface ToastOptions extends Omit<ToastProps, 'id' | 'onDismiss' | 'dismissLabel'> {
  /** An open toast with the same id is replaced, for example "Saving" with "Saved". */
  id?: string;
  /**
   * Milliseconds until the toast disappears. Pauses under the pointer, with keyboard focus and
   * while the page is hidden. With 0 it stays until it is dismissed.
   * @default 5000, or 0 for errors and toasts with an action, which nobody should miss
   */
  timeout?: number;
}

export interface ToastController {
  /**
   * Shows a toast and returns its id. Takes the props of `Toast`, an `id` to replace an open toast, and a
   * `timeout` in milliseconds: 5000 by default, 0 to keep it, as for errors and toasts with an action.
   */
  showToast: (options: ToastOptions) => string;
  /** Closes the toast with this id. */
  dismissToast: (id: string) => void;
  /** Closes all toasts. */
  dismissAllToasts: () => void;
}

export const ToastContext = createContext<ToastController | undefined>(undefined);

/** Shows and dismisses toasts. The functions never change, so they are safe in dependencies. */
export const useToastController = (): ToastController => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastController needs a ToastProvider around the component');
  }
  return context;
};
