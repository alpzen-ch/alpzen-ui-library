'use client';

import { createContext, useContext } from 'react';
import type { SyntheticEvent } from 'react';

export interface DialogContextValue {
  open: boolean;
  setOpen: (event: SyntheticEvent, open: boolean) => void;
  modalType: 'modal' | 'alert';
  titleId: string;
  contentId: string;
}

export const DialogContext = createContext<DialogContextValue | undefined>(undefined);

/** Whether a component is on the surface of the dialog or outside of it. */
export const DialogSurfaceContext = createContext(false);

export const useDialogContext = (component: string): DialogContextValue => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error(`${component} has to be inside a Dialog.`);
  }
  return context;
};
