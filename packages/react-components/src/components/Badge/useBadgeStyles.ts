'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import type { BadgeState } from './Badge.types.js';

export const badgeClassNames = { root: 'alp-Badge', icon: 'alp-Badge__icon' };

const useRootStyles = makeStyles({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    verticalAlign: 'middle',
    whiteSpace: 'nowrap',
    fontFamily: tokens.fontFamilyBase,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
    fontWeight: tokens.fontWeightMedium,
    fontVariantNumeric: 'tabular-nums',
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
  },
  small: { minHeight: '18px', padding: `0 ${tokens.spacingSNudge}`, gap: tokens.spacingXXS },
  medium: { minHeight: '22px', padding: `0 ${tokens.spacingS}`, gap: tokens.spacingXS },
  large: {
    minHeight: '28px',
    padding: `0 ${tokens.spacingMNudge}`,
    gap: tokens.spacingXS,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  circular: { borderRadius: tokens.borderRadiusCircular },
  rounded: { borderRadius: tokens.borderRadiusSmall, cornerShape: tokens.cornerShapeSmooth },
});

const useTintStyles = makeStyles({
  neutral: {
    color: tokens.colorNeutralForeground2,
    backgroundColor: tokens.colorNeutralBackground1Selected,
    ...shorthands.borderColor(tokens.colorNeutralStroke1),
  },
  brand: {
    color: tokens.colorBrandForeground2,
    backgroundColor: tokens.colorBrandBackgroundSubtle,
    ...shorthands.borderColor(tokens.colorBrandStrokeSubtle),
  },
  success: {
    color: tokens.colorSuccessForeground,
    backgroundColor: tokens.colorSuccessBackground,
    ...shorthands.borderColor(tokens.colorSuccessStroke),
  },
  warning: {
    color: tokens.colorWarningForeground,
    backgroundColor: tokens.colorWarningBackground,
    ...shorthands.borderColor(tokens.colorWarningStroke),
  },
  danger: {
    color: tokens.colorDangerForeground,
    backgroundColor: tokens.colorDangerBackground,
    ...shorthands.borderColor(tokens.colorDangerStroke),
  },
});

// Swaps the foreground and background of the tint, which keeps the same contrast.
const useFilledStyles = makeStyles({
  neutral: {
    color: tokens.colorNeutralBackground1,
    backgroundColor: tokens.colorNeutralForeground3,
    ...shorthands.borderColor('transparent'),
  },
  brand: {
    color: tokens.colorNeutralForegroundOnBrand,
    backgroundColor: tokens.colorBrandBackground,
    ...shorthands.borderColor('transparent'),
  },
  success: {
    color: tokens.colorSuccessBackground,
    backgroundColor: tokens.colorSuccessForeground,
    ...shorthands.borderColor('transparent'),
  },
  warning: {
    color: tokens.colorWarningBackground,
    backgroundColor: tokens.colorWarningForeground,
    ...shorthands.borderColor('transparent'),
  },
  danger: {
    color: tokens.colorDangerBackground,
    backgroundColor: tokens.colorDangerForeground,
    ...shorthands.borderColor('transparent'),
  },
});

const useOtherStyles = makeStyles({
  outline: { backgroundColor: 'transparent' },
  icon: { display: 'inline-flex', flexShrink: 0, fontSize: '12px' },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useBadgeStyles = (state: BadgeState): BadgeState => {
  const root = useRootStyles();
  const tint = useTintStyles();
  const filled = useFilledStyles();
  const other = useOtherStyles();
  const { appearance, color, size, shape } = state;

  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        badgeClassNames.root,
        root.base,
        root[size],
        root[shape],
        (appearance === 'filled' ? filled : tint)[color],
        appearance === 'outline' && other.outline,
        state.root.className,
      ),
    },
    icon: state.icon && {
      ...state.icon,
      className: mergeClasses(badgeClassNames.icon, other.icon, state.icon.className),
    },
  };
};
