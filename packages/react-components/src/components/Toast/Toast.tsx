'use client';

import { forwardRef } from 'react';
import { renderToast } from './renderToast.js';
import type { ToastProps } from './Toast.types.js';
import { useToast } from './useToast.js';
import { useToastStyles } from './useToastStyles.js';

/** Looks of one message. To show it above the page, use `useToastController`. */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(props, ref) {
  return renderToast(useToastStyles(useToast(props, ref)));
});
