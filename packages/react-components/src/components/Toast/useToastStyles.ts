'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens, typography } from '../../theme/index.js';
import { floatingSurface } from '../shared/floatingStyles.js';
import type { ToastState } from './Toast.types.js';

export const toastClassNames = {
  root: 'alp-Toast',
  icon: 'alp-Toast__icon',
  title: 'alp-Toast__title',
  body: 'alp-Toast__body',
  action: 'alp-Toast__action',
  dismissButton: 'alp-Toast__dismissButton',
};

const useStyles = makeStyles({
  root: {
    ...floatingSurface,
    display: 'flex',
    alignItems: 'flex-start',
    gap: tokens.spacingS,
    width: '100%',
    maxWidth: '360px',
    padding: tokens.spacingM,
    textAlign: 'start',
    borderRadius: tokens.borderRadiusLarge,
    boxShadow: tokens.elevationPopover,
  },
  // As high as the first line of the title. A smaller `Spinner` takes the same space, so that
  // the title stays in place when the result replaces it.
  icon: {
    minWidth: tokens.iconSizeMedium,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    height: tokens.lineHeightBase300,
    fontSize: tokens.iconSizeMedium,
  },
  info: { color: tokens.colorBrandForeground1 },
  success: { color: tokens.colorSuccessForeground },
  warning: { color: tokens.colorWarningForeground },
  error: { color: tokens.colorDangerForeground },

  text: { flexGrow: 1, minWidth: 0, overflowWrap: 'anywhere' },
  title: typography.label,
  body: { ...typography.body, color: tokens.colorNeutralForeground2 },
  // The buttons are higher than the title. They stay in line with it without adding height.
  button: {
    flexShrink: 0,
    marginBlock: `calc((${tokens.lineHeightBase300} - ${tokens.controlHeightSmall}) / 2)`,
  },
  action: { display: 'flex' },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useToastStyles = (state: ToastState): ToastState & { textClassName: string } => {
  const styles = useStyles();
  const { intent, root, icon, title, body, action, dismissButton } = state;
  return {
    ...state,
    textClassName: styles.text,
    root: { ...root, className: mergeClasses(toastClassNames.root, styles.root, root.className) },
    icon: icon && {
      ...icon,
      className: mergeClasses(toastClassNames.icon, styles.icon, styles[intent], icon.className),
    },
    title: {
      ...title,
      className: mergeClasses(toastClassNames.title, styles.title, title.className),
    },
    body: body && {
      ...body,
      className: mergeClasses(toastClassNames.body, styles.body, body.className),
    },
    action: action && {
      ...action,
      className: mergeClasses(
        toastClassNames.action,
        styles.button,
        styles.action,
        action.className,
      ),
    },
    dismissButton: dismissButton && {
      ...dismissButton,
      className: mergeClasses(
        toastClassNames.dismissButton,
        styles.button,
        dismissButton.className,
      ),
    },
  };
};
