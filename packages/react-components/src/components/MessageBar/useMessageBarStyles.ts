'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens, typography } from '../../theme/index.js';
import type { MessageBarState } from './MessageBar.types.js';

export const messageBarClassNames = {
  root: 'alp-MessageBar',
  icon: 'alp-MessageBar__icon',
  content: 'alp-MessageBar__content',
  title: 'alp-MessageBar__title',
  actions: 'alp-MessageBar__actions',
  dismissButton: 'alp-MessageBar__dismissButton',
};

const useStyles = makeStyles({
  root: {
    ...typography.body,
    display: 'flex',
    alignItems: 'flex-start',
    gap: tokens.spacingS,
    boxSizing: 'border-box',
    padding: tokens.spacingM,
    color: tokens.colorNeutralForeground1,
    fontFamily: tokens.fontFamilyBase,
    borderRadius: tokens.borderRadiusLarge,
    cornerShape: tokens.cornerShapeSmooth,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
  },
  icon: {
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
    height: tokens.lineHeightBase300,
    fontSize: tokens.iconSizeMedium,
  },
  content: { flexGrow: 1, flexShrink: 1, flexBasis: '0', minWidth: 0, overflowWrap: 'anywhere' },
  title: typography.label,
  // The buttons are higher than the text. They stay in line with it without adding height.
  button: {
    flexShrink: 0,
    marginBlock: `calc((${tokens.lineHeightBase300} - ${tokens.controlHeightSmall}) / 2)`,
  },
  actions: { display: 'flex', alignItems: 'center', gap: tokens.spacingS },
});

const useIntentStyles = makeStyles({
  info: {
    backgroundColor: tokens.colorBrandBackgroundSubtle,
    ...shorthands.borderColor(tokens.colorBrandStrokeSubtle),
  },
  success: {
    backgroundColor: tokens.colorSuccessBackground,
    ...shorthands.borderColor(tokens.colorSuccessStroke),
  },
  warning: {
    backgroundColor: tokens.colorWarningBackground,
    ...shorthands.borderColor(tokens.colorWarningStroke),
  },
  error: {
    backgroundColor: tokens.colorDangerBackground,
    ...shorthands.borderColor(tokens.colorDangerStroke),
  },
});

const useIconStyles = makeStyles({
  info: { color: tokens.colorBrandForeground2 },
  success: { color: tokens.colorSuccessForeground },
  warning: { color: tokens.colorWarningForeground },
  error: { color: tokens.colorDangerForeground },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useMessageBarStyles = (state: MessageBarState): MessageBarState => {
  const styles = useStyles();
  const intents = useIntentStyles();
  const icons = useIconStyles();
  const { intent, root, icon, content, title, actions, dismissButton } = state;
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        messageBarClassNames.root,
        styles.root,
        intents[intent],
        root.className,
      ),
    },
    icon: icon && {
      ...icon,
      className: mergeClasses(
        messageBarClassNames.icon,
        styles.icon,
        icons[intent],
        icon.className,
      ),
    },
    content: {
      ...content,
      className: mergeClasses(messageBarClassNames.content, styles.content, content.className),
    },
    title: title && {
      ...title,
      className: mergeClasses(messageBarClassNames.title, styles.title, title.className),
    },
    actions: actions && {
      ...actions,
      className: mergeClasses(
        messageBarClassNames.actions,
        styles.button,
        styles.actions,
        actions.className,
      ),
    },
    dismissButton: dismissButton && {
      ...dismissButton,
      className: mergeClasses(
        messageBarClassNames.dismissButton,
        styles.button,
        dismissButton.className,
      ),
    },
  };
};
