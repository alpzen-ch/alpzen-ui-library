'use client';

import { useContext, useId, useMemo } from 'react';
import type { ReactElement, ReactNode, SyntheticEvent } from 'react';
import { useControllableState, useTriggerElement } from '../../utilities/index.js';
import { DialogContext, DialogSurfaceContext, useDialogContext } from './DialogContext.js';
import type { DialogContextValue } from './DialogContext.js';

export interface DialogOnOpenChangeData {
  open: boolean;
}

export interface DialogProps {
  /** A `DialogSurface`, and a `DialogTrigger` unless the dialog is opened with `open`. */
  children: ReactNode;
  /** Whether the dialog is open, if you keep the state yourself. */
  open?: boolean;
  /** Whether the dialog is open at the start, if it keeps its own state. */
  defaultOpen?: boolean;
  /** Called when the dialog wants to open or close. The new state is in `data.open`. */
  onOpenChange?: (event: SyntheticEvent, data: DialogOnOpenChangeData) => void;
  /** An `alert` needs a decision: a click next to it does not close it. @default 'modal' */
  modalType?: 'modal' | 'alert';
}

/** Window above the page that has to be closed before anything else can be used. */
export const Dialog = ({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  modalType = 'modal',
}: DialogProps): ReactElement => {
  const id = useId();
  const [open, setOpen] = useControllableState({
    value: controlledOpen,
    defaultValue: defaultOpen,
  });
  const context = useMemo<DialogContextValue>(
    () => ({
      open,
      setOpen: (event, next) => {
        setOpen(next);
        onOpenChange?.(event, { open: next });
      },
      modalType,
      titleId: `${id}title`,
      contentId: `${id}content`,
    }),
    [open, setOpen, onOpenChange, modalType, id],
  );
  return (
    <DialogContext.Provider value={context}>
      <DialogSurfaceContext.Provider value={false}>{children}</DialogSurfaceContext.Provider>
    </DialogContext.Provider>
  );
};

export interface DialogTriggerProps {
  /** One element, such as a `Button`. */
  children: ReactElement;
  /** @default 'close' on the surface of the dialog, otherwise 'open' */
  action?: 'open' | 'close';
}

/** Opens or closes the dialog when its child is clicked. */
export const DialogTrigger = ({ children, action }: DialogTriggerProps): ReactElement => {
  const { open, setOpen } = useDialogContext('DialogTrigger');
  const onSurface = useContext(DialogSurfaceContext);
  const opens = action ? action === 'open' : !onSurface;
  return useTriggerElement(children, {
    ...(opens && { 'aria-haspopup': 'dialog', 'aria-expanded': open }),
    onClick: (event: React.MouseEvent) => setOpen(event, opens),
  });
};

DialogTrigger.isTrigger = true;
