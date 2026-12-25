'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import type { InputState } from './Input.types.js';

export const inputClassNames = {
  root: 'alp-Input',
  input: 'alp-Input__input',
  contentBefore: 'alp-Input__contentBefore',
  contentAfter: 'alp-Input__contentAfter',
};

const useRootStyles = makeStyles({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    minWidth: 0,
    verticalAlign: 'middle',
    fontFamily: tokens.fontFamilyBase,
    color: tokens.colorNeutralForeground1,
    borderRadius: tokens.borderRadiusMedium,
    cornerShape: tokens.cornerShapeSmooth,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    ...shorthands.borderColor(tokens.colorNeutralStrokeControl),
    transitionProperty: 'background-color, border-color',
    transitionDuration: tokens.durationFaster,
    transitionTimingFunction: tokens.curveEasyEase,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
    '@media (hover: hover)': {
      ':hover:not(:focus-within)': {
        ...shorthands.borderColor(tokens.colorNeutralStrokeAccessible),
      },
    },
    // The ring lies on the border, so that the field does not seem to grow.
    ':focus-within': {
      ...shorthands.borderColor(tokens.colorStrokeFocus),
      outlineWidth: tokens.strokeWidthThick,
      outlineStyle: 'solid',
      outlineColor: tokens.colorStrokeFocus,
      outlineOffset: '-1px',
    },
  },
  outline: { backgroundColor: tokens.colorNeutralBackground1 },
  filled: { backgroundColor: tokens.colorNeutralBackground3 },
  invalid: {
    ...shorthands.borderColor(tokens.colorDangerForeground),
    '@media (hover: hover)': {
      ':hover:not(:focus-within)': { ...shorthands.borderColor(tokens.colorDangerForeground) },
    },
    ':focus-within': {
      ...shorthands.borderColor(tokens.colorDangerForeground),
      outlineColor: tokens.colorDangerForeground,
    },
  },
  disabled: {
    color: tokens.colorNeutralForegroundDisabled,
    backgroundColor: tokens.colorNeutralBackgroundDisabled,
    cursor: 'not-allowed',
    ...shorthands.borderColor(tokens.colorNeutralStrokeDisabled),
    '@media (hover: hover)': {
      ':hover:not(:focus-within)': { ...shorthands.borderColor(tokens.colorNeutralStrokeDisabled) },
    },
    '@media (forced-colors: active)': { ...shorthands.borderColor('GrayText') },
  },

  small: {
    height: '24px',
    paddingInline: tokens.spacingS,
    gap: tokens.spacingXS,
    fontSize: tokens.fontSizeBase200,
  },
  medium: {
    height: '32px',
    paddingInline: tokens.spacingMNudge,
    gap: tokens.spacingSNudge,
    fontSize: tokens.fontSizeBase300,
  },
  large: {
    height: '40px',
    paddingInline: tokens.spacingM,
    gap: tokens.spacingS,
    fontSize: tokens.fontSizeBase400,
  },
});

const useStyles = makeStyles({
  input: {
    flexGrow: 1,
    alignSelf: 'stretch',
    boxSizing: 'border-box',
    width: '100%',
    minWidth: 0,
    margin: 0,
    padding: 0,
    color: 'inherit',
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    ...shorthands.borderStyle('none'),
    // The root shows the focus.
    outlineStyle: 'none',
    '::placeholder': { color: tokens.colorNeutralForeground3, opacity: 1 },
  },
  inputDisabled: {
    cursor: 'not-allowed',
    '::placeholder': { color: tokens.colorNeutralForegroundDisabled },
  },
  content: {
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
    color: tokens.colorNeutralForeground3,
  },
  contentDisabled: { color: 'inherit' },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useInputStyles = (state: InputState): InputState => {
  const root = useRootStyles();
  const styles = useStyles();
  const { appearance, size, disabled, invalid, contentBefore, contentAfter } = state;
  const contentClass = mergeClasses(styles.content, disabled && styles.contentDisabled);

  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        inputClassNames.root,
        root.base,
        root[appearance],
        root[size],
        invalid && root.invalid,
        disabled && root.disabled,
        state.root.className,
      ),
    },
    input: {
      ...state.input,
      className: mergeClasses(
        inputClassNames.input,
        styles.input,
        disabled && styles.inputDisabled,
        state.input.className,
      ),
    },
    contentBefore: contentBefore && {
      ...contentBefore,
      className: mergeClasses(inputClassNames.contentBefore, contentClass, contentBefore.className),
    },
    contentAfter: contentAfter && {
      ...contentAfter,
      className: mergeClasses(inputClassNames.contentAfter, contentClass, contentAfter.className),
    },
  };
};
