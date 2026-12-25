'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { useFrameClassName } from '../shared/useFrameClassName.js';
import type { InputState } from './Input.types.js';

export const inputClassNames = {
  root: 'alp-Input',
  input: 'alp-Input__input',
  contentBefore: 'alp-Input__contentBefore',
  contentAfter: 'alp-Input__contentAfter',
};

const useRootStyles = makeStyles({
  small: {
    height: tokens.controlHeightSmall,
    paddingInline: tokens.fieldPaddingSmall,
    gap: tokens.spacingXS,
    fontSize: tokens.fontSizeBase200,
  },
  medium: {
    height: tokens.controlHeightMedium,
    paddingInline: tokens.fieldPaddingMedium,
    gap: tokens.spacingSNudge,
    fontSize: tokens.fontSizeBase300,
  },
  large: {
    height: tokens.controlHeightLarge,
    paddingInline: tokens.fieldPaddingLarge,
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
  const frame = useFrameClassName(state);
  const { size, disabled, contentBefore, contentAfter } = state;
  const contentClass = mergeClasses(styles.content, disabled && styles.contentDisabled);

  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(inputClassNames.root, frame, root[size], state.root.className),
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
