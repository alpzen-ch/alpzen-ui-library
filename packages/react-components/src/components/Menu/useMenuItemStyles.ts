'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens, typography } from '../../theme/index.js';
import type { MenuItemState } from './MenuItem.types.js';

export const menuItemClassNames = {
  root: 'alp-MenuItem',
  icon: 'alp-MenuItem__icon',
  content: 'alp-MenuItem__content',
  secondaryContent: 'alp-MenuItem__secondaryContent',
};

const useStyles = makeStyles({
  root: {
    ...typography.body,
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingS,
    boxSizing: 'border-box',
    width: '100%',
    minHeight: tokens.controlHeightMedium,
    margin: 0,
    paddingBlock: tokens.spacingXS,
    paddingInlineStart: tokens.controlPaddingSmall,
    paddingInlineEnd: tokens.controlPaddingSmall,
    textAlign: 'start',
    cursor: 'pointer',
    userSelect: 'none',
    color: tokens.colorNeutralForeground1,
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    // The popover has 12px corners and 4px padding.
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
    ...shorthands.borderStyle('none'),
    outlineStyle: 'none',
    // No transition: the highlight has to follow the pointer and arrow keys at once.
    ':focus': { backgroundColor: tokens.colorSubtleBackgroundHover },
    ':focus-visible': {
      outlineWidth: tokens.strokeWidthThick,
      outlineStyle: 'solid',
      outlineColor: tokens.colorStrokeFocus,
      outlineOffset: '-2px',
    },
    ':active': { backgroundColor: tokens.colorSubtleBackgroundPressed },
    '@media (forced-colors: active)': {
      ':focus': { outlineWidth: '2px', outlineStyle: 'solid', outlineColor: 'Highlight' },
    },
  },
  danger: { color: tokens.colorDangerForeground },
  disabled: {
    cursor: 'not-allowed',
    color: tokens.colorNeutralForegroundDisabled,
    ':active': { backgroundColor: 'transparent' },
    '@media (forced-colors: active)': { color: 'GrayText' },
  },
  icon: {
    display: 'inline-flex',
    flexShrink: 0,
    fontSize: tokens.iconSizeMedium,
    color: tokens.colorNeutralForeground3,
  },
  iconColored: { color: 'inherit' },
  content: { flexGrow: 1, minWidth: 0 },
  secondaryContent: {
    ...typography.caption,
    flexShrink: 0,
    paddingInlineStart: tokens.spacingL,
    color: tokens.colorNeutralForeground3,
  },
  secondaryDisabled: { color: 'inherit' },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useMenuItemStyles = (state: MenuItemState): MenuItemState => {
  const styles = useStyles();
  const { color, disabled, root, icon, content, secondaryContent } = state;
  const danger = color === 'danger';
  return {
    ...state,
    root: {
      ...root,
      className: mergeClasses(
        menuItemClassNames.root,
        styles.root,
        danger && styles.danger,
        disabled && styles.disabled,
        root.className,
      ),
    },
    icon: icon && {
      ...icon,
      className: mergeClasses(
        menuItemClassNames.icon,
        styles.icon,
        (danger || disabled) && styles.iconColored,
        icon.className,
      ),
    },
    content: { ...content, className: mergeClasses(menuItemClassNames.content, styles.content) },
    secondaryContent: secondaryContent && {
      ...secondaryContent,
      className: mergeClasses(
        menuItemClassNames.secondaryContent,
        styles.secondaryContent,
        disabled && styles.secondaryDisabled,
        secondaryContent.className,
      ),
    },
  };
};
