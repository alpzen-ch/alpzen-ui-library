'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createFocusOutlineStyle, createHoverStyle } from '../../utilities/index.js';
import type { AccordionHeaderState } from './Accordion.types.js';

export const accordionHeaderClassNames = {
  root: 'alp-AccordionHeader',
  button: 'alp-AccordionHeader__button',
  icon: 'alp-AccordionHeader__icon',
  expandIcon: 'alp-AccordionHeader__expandIcon',
};

const useStyles = makeStyles({
  root: {
    margin: 0,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    fontWeight: tokens.fontWeightMedium,
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingS,
    boxSizing: 'border-box',
    width: '100%',
    minHeight: '44px',
    margin: 0,
    paddingBlock: tokens.spacingS,
    paddingInline: tokens.spacingM,
    textAlign: 'start',
    cursor: 'pointer',
    color: tokens.colorNeutralForeground1,
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
    ...shorthands.borderStyle('none'),
    transitionProperty: 'background-color',
    transitionDuration: tokens.durationFast,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
    ...createHoverStyle({ backgroundColor: tokens.colorSubtleBackgroundHover }),
    ':active': {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
      transitionDuration: tokens.durationUltraFast,
    },
  },
  focus: createFocusOutlineStyle(),
  focusInside: { ':focus-visible': { outlineOffset: '-2px' } },
  // Same corners as the card around it, minus its border.
  buttonCards: { minHeight: '48px', paddingInline: tokens.spacingL, borderRadius: '11px' },
  buttonDisabled: {
    cursor: 'not-allowed',
    color: tokens.colorNeutralForegroundDisabled,
    ...createHoverStyle({ backgroundColor: 'transparent' }),
    ':active': { backgroundColor: 'transparent' },
  },
  icon: { display: 'inline-flex', flexShrink: 0, fontSize: '18px' },
  iconColor: { color: tokens.colorNeutralForeground3 },
  expandIcon: {
    display: 'inline-flex',
    flexShrink: 0,
    marginInlineStart: 'auto',
    fontSize: '16px',
    transitionProperty: 'transform',
    transitionDuration: tokens.durationSlow,
    transitionTimingFunction: tokens.curveDecelerate,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
  },
  expandIconOpen: { transform: 'rotate(180deg)' },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useAccordionHeaderStyles = (state: AccordionHeaderState): AccordionHeaderState => {
  const styles = useStyles();
  const { appearance, open, disabled, button, icon, expandIcon } = state;
  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(accordionHeaderClassNames.root, styles.root, state.root.className),
    },
    button: {
      ...button,
      className: mergeClasses(
        accordionHeaderClassNames.button,
        styles.button,
        styles.focus,
        styles.focusInside,
        appearance === 'cards' && styles.buttonCards,
        disabled && styles.buttonDisabled,
        button.className,
      ),
    },
    icon: icon && {
      ...icon,
      className: mergeClasses(
        accordionHeaderClassNames.icon,
        styles.icon,
        !disabled && styles.iconColor,
        icon.className,
      ),
    },
    expandIcon: expandIcon && {
      ...expandIcon,
      className: mergeClasses(
        accordionHeaderClassNames.expandIcon,
        styles.expandIcon,
        !disabled && styles.iconColor,
        open && styles.expandIconOpen,
        expandIcon.className,
      ),
    },
  };
};
