'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { tokens, typography } from '../../theme/index.js';
import { useDialogContext } from './DialogContext.js';

export const dialogBodyClassNames = { root: 'alp-DialogBody' };
export const dialogTitleClassNames = { root: 'alp-DialogTitle', action: 'alp-DialogTitle__action' };
export const dialogContentClassNames = { root: 'alp-DialogContent' };
export const dialogActionsClassNames = { root: 'alp-DialogActions' };

export type DialogBodyProps = ComponentPropsWithoutRef<'div'>;
export interface DialogTitleProps extends ComponentPropsWithoutRef<'h2'> {
  /** Button at the end of the title, usually to close the dialog. */
  action?: ReactNode;
}
export type DialogContentProps = ComponentPropsWithoutRef<'div'>;
export type DialogActionsProps = ComponentPropsWithoutRef<'div'>;

const useStyles = makeStyles({
  body: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    minWidth: 0,
    minHeight: 0,
  },
  titleRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: tokens.spacingM,
    paddingTop: tokens.surfacePaddingMedium,
    paddingInline: tokens.surfacePaddingMedium,
  },
  title: { ...typography.title, flexGrow: 1, minWidth: 0, margin: 0, overflowWrap: 'break-word' },
  // The button is higher than the title. Its text stays in line without moving the content.
  action: { display: 'flex', flexShrink: 0, marginBlock: '-2px', marginInlineEnd: '-6px' },
  content: {
    ...typography.body,
    flexGrow: 1,
    minHeight: 0,
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    // Inside the scroll area, so that focus rings are not cut off.
    paddingBlock: tokens.surfaceGapMedium,
    paddingInline: tokens.surfacePaddingMedium,
    color: tokens.colorNeutralForeground2,
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: tokens.spacingS,
    paddingTop: tokens.surfaceGapSmall,
    paddingBottom: tokens.surfacePaddingMedium,
    paddingInline: tokens.surfacePaddingMedium,
  },
});

/** Arranges title, content and actions. Only the content scrolls. */
export const DialogBody = forwardRef<HTMLDivElement, DialogBodyProps>(function DialogBody(
  { className, ...rest },
  ref,
) {
  return (
    <div
      {...rest}
      ref={ref}
      className={mergeClasses(dialogBodyClassNames.root, useStyles().body, className)}
    />
  );
});

/** Names the dialog, also for screen readers. */
export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(function DialogTitle(
  { action, className, ...rest },
  ref,
) {
  const styles = useStyles();
  const { titleId } = useDialogContext('DialogTitle');
  return (
    <div className={styles.titleRow}>
      <h2
        {...rest}
        id={titleId}
        ref={ref}
        className={mergeClasses(dialogTitleClassNames.root, styles.title, className)}
      />
      {action && (
        <div className={mergeClasses(dialogTitleClassNames.action, styles.action)}>{action}</div>
      )}
    </div>
  );
});

/** Text or fields of the dialog. Scrolls if there is not enough space. */
export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { className, ...rest },
  ref,
) {
  const { contentId } = useDialogContext('DialogContent');
  return (
    <div
      {...rest}
      id={contentId}
      ref={ref}
      className={mergeClasses(dialogContentClassNames.root, useStyles().content, className)}
    />
  );
});

/** Buttons at the end of the dialog. */
export const DialogActions = forwardRef<HTMLDivElement, DialogActionsProps>(function DialogActions(
  { className, ...rest },
  ref,
) {
  return (
    <div
      {...rest}
      ref={ref}
      className={mergeClasses(dialogActionsClassNames.root, useStyles().actions, className)}
    />
  );
});
