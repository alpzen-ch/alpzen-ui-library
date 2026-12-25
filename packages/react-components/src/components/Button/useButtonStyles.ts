'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import {
  createFocusOutlineStyle,
  createHoverStyle,
  createPressStyle,
} from '../../utilities/index.js';
import type { ButtonState } from './Button.types.js';

/** Stable class names, for use as selectors by consumers. */
export const buttonClassNames = { root: 'alp-Button', icon: 'alp-Button__icon' };

const useRootStyles = makeStyles({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    margin: 0,
    verticalAlign: 'middle',
    textDecorationLine: 'none',
    cursor: 'pointer',
    userSelect: 'none',
    fontFamily: tokens.fontFamilyBase,
    fontWeight: tokens.fontWeightMedium,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    transitionProperty: 'background-color, border-color, color, transform',
    transitionDuration: tokens.durationFast,
    transitionTimingFunction: tokens.curveEasyEase,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
  },
  focus: createFocusOutlineStyle(),
  press: createPressStyle(),

  secondary: {
    color: tokens.colorNeutralForeground1,
    backgroundColor: tokens.colorBrandBackgroundSubtle,
    ...shorthands.borderColor('transparent'),
    ...createHoverStyle({ backgroundColor: tokens.colorBrandBackgroundSubtleHover }),
    ':active': { backgroundColor: tokens.colorBrandBackgroundSubtlePressed },
  },
  primary: {
    color: tokens.colorNeutralForegroundOnBrand,
    backgroundColor: tokens.colorBrandBackground,
    ...shorthands.borderColor('transparent'),
    ...createHoverStyle({ backgroundColor: tokens.colorBrandBackgroundHover }),
    ':active': { backgroundColor: tokens.colorBrandBackgroundPressed },
  },
  outline: {
    color: tokens.colorNeutralForeground1,
    backgroundColor: 'transparent',
    ...shorthands.borderColor(tokens.colorNeutralStroke1),
    ...createHoverStyle({
      backgroundColor: tokens.colorSubtleBackgroundHover,
      ...shorthands.borderColor(tokens.colorNeutralStroke1Hover),
    }),
    ':active': {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
      ...shorthands.borderColor(tokens.colorNeutralStroke1Pressed),
    },
  },
  subtle: {
    color: tokens.colorNeutralForeground2,
    backgroundColor: tokens.colorSubtleBackground,
    ...shorthands.borderColor('transparent'),
    ...createHoverStyle({ backgroundColor: tokens.colorSubtleBackgroundHover }),
    ':active': { backgroundColor: tokens.colorSubtleBackgroundPressed },
  },
  transparent: {
    color: tokens.colorNeutralForeground2,
    backgroundColor: 'transparent',
    ...shorthands.borderColor('transparent'),
    ...createHoverStyle({ color: tokens.colorBrandForeground1Hover }),
    ':active': { color: tokens.colorBrandForeground1Pressed },
  },

  small: {
    minHeight: '24px',
    padding: `0 ${tokens.spacingS}`,
    gap: tokens.spacingXS,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },
  medium: {
    minHeight: '32px',
    padding: `${tokens.spacingXS} ${tokens.spacingM}`,
    gap: tokens.spacingSNudge,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    minHeight: '40px',
    padding: `${tokens.spacingS} ${tokens.spacingL}`,
    gap: tokens.spacingSNudge,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
  },

  rounded: {
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
  },
  circular: { borderRadius: tokens.borderRadiusCircular },
  square: { borderRadius: tokens.borderRadiusNone },

  iconOnlySmall: { minWidth: '24px', maxWidth: '24px', padding: 0 },
  iconOnlyMedium: { minWidth: '32px', maxWidth: '32px', padding: 0 },
  iconOnlyLarge: { minWidth: '40px', maxWidth: '40px', padding: 0 },
});

const disabledColorsFilled = {
  color: tokens.colorNeutralForegroundDisabled,
  backgroundColor: tokens.colorNeutralBackgroundDisabled,
  ...shorthands.borderColor('transparent'),
};
const disabledColorsOutline = {
  color: tokens.colorNeutralForegroundDisabled,
  backgroundColor: 'transparent',
  ...shorthands.borderColor(tokens.colorNeutralStrokeDisabled),
};
const disabledColorsBare = {
  color: tokens.colorNeutralForegroundDisabled,
  backgroundColor: 'transparent',
  ...shorthands.borderColor('transparent'),
};

const useDisabledStyles = makeStyles({
  base: {
    cursor: 'not-allowed',
    '@media (prefers-reduced-motion: no-preference)': { ':active': { transform: 'none' } },
    '@media (forced-colors: active)': { color: 'GrayText', ...shorthands.borderColor('GrayText') },
  },
  filled: {
    ...disabledColorsFilled,
    ...createHoverStyle(disabledColorsFilled),
    ':active': disabledColorsFilled,
  },
  outline: {
    ...disabledColorsOutline,
    ...createHoverStyle(disabledColorsOutline),
    ':active': disabledColorsOutline,
  },
  bare: {
    ...disabledColorsBare,
    ...createHoverStyle(disabledColorsBare),
    ':active': disabledColorsBare,
  },
});

const useIconStyles = makeStyles({
  base: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  small: { fontSize: '16px', width: '16px', height: '16px' },
  medium: { fontSize: '20px', width: '20px', height: '20px' },
  large: { fontSize: '24px', width: '24px', height: '24px' },
});

const iconOnlyStyle = {
  small: 'iconOnlySmall',
  medium: 'iconOnlyMedium',
  large: 'iconOnlyLarge',
} as const;

const disabledStyle = {
  secondary: 'filled',
  primary: 'filled',
  outline: 'outline',
  subtle: 'bare',
  transparent: 'bare',
} as const;

/** Returns the state with the class names of the Alpzen design added. */
export const useButtonStyles = (state: ButtonState): ButtonState => {
  const root = useRootStyles();
  const disabled = useDisabledStyles();
  const icon = useIconStyles();
  const { appearance, size, shape, iconOnly } = state;
  const isDisabled = state.disabled || state.disabledFocusable;

  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        buttonClassNames.root,
        root.base,
        root.focus,
        root.press,
        root[appearance],
        root[size],
        root[shape],
        iconOnly && root[iconOnlyStyle[size]],
        isDisabled && disabled.base,
        isDisabled && disabled[disabledStyle[appearance]],
        state.root.className,
      ),
    },
    icon: state.icon && {
      ...state.icon,
      className: mergeClasses(buttonClassNames.icon, icon.base, icon[size], state.icon.className),
    },
  };
};
