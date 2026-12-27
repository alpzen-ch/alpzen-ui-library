'use client';

import { makeStaticStyles, makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef, useRef } from 'react';
import type { ComponentPropsWithoutRef, ForwardedRef, MouseEvent, PointerEvent } from 'react';
import { tokens } from '../../theme/index.js';
import { useIsomorphicLayoutEffect, useMergedRefs } from '../../utilities/index.js';
import { appear, floatingSurface } from '../shared/floatingStyles.js';
import { focusableSelector } from '../shared/focusable.js';
import { addModal } from '../shared/modalStack.js';
import { DialogSurfaceContext, useDialogContext } from './DialogContext.js';

export const dialogSurfaceClassNames = { root: 'alp-DialogSurface' };

export type DialogSurfaceProps = Omit<ComponentPropsWithoutRef<'dialog'>, 'open'>;

// The page behind the dialog does not scroll.
const useStaticStyles = makeStaticStyles({
  'html:has(.alp-DialogSurface[open])': { overflow: 'hidden' },
});

const useStyles = makeStyles({
  root: {
    ...floatingSurface,
    width: `min(560px, calc(100% - 2 * ${tokens.spacingL}))`,
    maxWidth: 'none',
    maxHeight: `calc(100dvh - 2 * ${tokens.spacingXXL})`,
    margin: 'auto',
    padding: 0,
    overflow: 'hidden',
    textAlign: 'start',
    borderRadius: tokens.borderRadiusXLarge,
    boxShadow: tokens.elevationDialog,
    ...appear({ transform: 'translateY(8px) scale(0.98)' }),
    animationDuration: tokens.durationNormal,
    '[open]': { display: 'flex' },
    // A form around the body passes the size on, so that only the content scrolls.
    '& > form': {
      display: 'flex',
      flexDirection: 'column',
      flexGrow: 1,
      minWidth: 0,
      minHeight: 0,
    },
    '::backdrop': {
      backgroundColor: tokens.colorBackdrop,
      ...appear({}),
      animationDuration: tokens.durationNormal,
    },
  },
});

/** Prefers the first field, then the first action, over the close button in the title. */
const focusInitial = (dialog: HTMLElement) =>
  (
    dialog.querySelector<HTMLElement>('[data-autofocus]') ??
    dialog.querySelector<HTMLElement>(`.alp-DialogContent ${focusableSelector}`) ??
    dialog.querySelector<HTMLElement>(`.alp-DialogActions ${focusableSelector}`)
  )?.focus();

/**
 * The window itself. Contains a `DialogBody`, or a `<form>` with one. The first field or action gets the focus, or the
 * element with `data-autofocus`.
 */
export const DialogSurface = forwardRef<HTMLDialogElement, DialogSurfaceProps>(
  function DialogSurface(props, ref) {
    return useDialogContext('DialogSurface').open ? (
      <OpenDialog {...props} dialogRef={ref} />
    ) : null;
  },
);

const OpenDialog = ({
  className,
  dialogRef: forwardedRef,
  onCancel,
  onClose,
  onPointerDown,
  onClick,
  children,
  ...rest
}: DialogSurfaceProps & { dialogRef: ForwardedRef<HTMLDialogElement> }) => {
  useStaticStyles();
  const styles = useStyles();
  const { setOpen, modalType, titleId, contentId } = useDialogContext('DialogSurface');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const ref = useMergedRefs(forwardedRef, dialogRef);
  const pressedBackdrop = useRef(false);
  const isAlert = modalType === 'alert';

  useIsomorphicLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return undefined;
    }
    // Missing in test environments such as jsdom.
    if (dialog.showModal) {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    focusInitial(dialog);
    const removeModal = addModal(dialog);
    return () => {
      removeModal();
      // Also gives the focus back to the element that had it before.
      dialog.close?.();
    };
  }, []);

  const isBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return (
      event.target === event.currentTarget &&
      (event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom)
    );
  };

  return (
    <dialog
      role={isAlert ? 'alertdialog' : undefined}
      aria-labelledby={rest['aria-label'] ? undefined : titleId}
      aria-describedby={isAlert ? contentId : undefined}
      {...rest}
      ref={ref}
      className={mergeClasses(dialogSurfaceClassNames.root, styles.root, className)}
      onCancel={(event) => {
        onCancel?.(event);
        // Also fires for a file input inside the dialog.
        if (event.target === event.currentTarget && !event.defaultPrevented) {
          event.preventDefault();
          setOpen(event, false);
        }
      }}
      onClose={(event) => {
        onClose?.(event);
        // Closed by the browser, for example with <form method="dialog">.
        if (event.target === event.currentTarget && !event.currentTarget.open) {
          setOpen(event, false);
        }
      }}
      onPointerDown={(event: PointerEvent<HTMLDialogElement>) => {
        onPointerDown?.(event);
        pressedBackdrop.current = isBackdrop(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        // Selecting text and releasing the button outside does not close the dialog.
        if (!isAlert && pressedBackdrop.current && isBackdrop(event)) {
          setOpen(event, false);
        }
      }}
    >
      <DialogSurfaceContext.Provider value={true}>{children}</DialogSurfaceContext.Provider>
    </dialog>
  );
};
