'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { useFrameClassName } from '../shared/useFrameClassName.js';
import type { TextareaState } from './Textarea.types.js';

export const textareaClassNames = { root: 'alp-Textarea', textarea: 'alp-Textarea__textarea' };

const useStyles = makeStyles({
  textarea: {
    boxSizing: 'border-box',
    width: '100%',
    minWidth: 0,
    margin: 0,
    color: 'inherit',
    backgroundColor: 'transparent',
    fontFamily: 'inherit',
    borderRadius: 'inherit',
    ...shorthands.borderStyle('none'),
    // The root shows the focus.
    outlineStyle: 'none',
    '::placeholder': { color: tokens.colorNeutralForeground3, opacity: 1 },
  },
  disabled: {
    cursor: 'not-allowed',
    '::placeholder': { color: tokens.colorNeutralForegroundDisabled },
  },
  // The first line is at the same height as in an `Input`.
  small: {
    paddingBlock: `calc((${tokens.controlHeightSmall} - ${tokens.lineHeightBase200}) / 2 - 1px)`,
    paddingInline: tokens.fieldPaddingSmall,
    fontSize: tokens.fontSizeBase200,
    lineHeight: tokens.lineHeightBase200,
  },
  medium: {
    paddingBlock: `calc((${tokens.controlHeightMedium} - ${tokens.lineHeightBase300}) / 2 - 1px)`,
    paddingInline: tokens.fieldPaddingMedium,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    paddingBlock: `calc((${tokens.controlHeightLarge} - ${tokens.lineHeightBase400}) / 2 - 1px)`,
    paddingInline: tokens.fieldPaddingLarge,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
  },
  resizeNone: { resize: 'none' },
  resizeHorizontal: { resize: 'horizontal' },
  resizeVertical: { resize: 'vertical' },
  resizeBoth: { resize: 'both' },
});

const resizeStyle = {
  none: 'resizeNone',
  horizontal: 'resizeHorizontal',
  vertical: 'resizeVertical',
  both: 'resizeBoth',
} as const;

/** Returns the state with the class names of the Alpzen design added. */
export const useTextareaStyles = (state: TextareaState): TextareaState => {
  const styles = useStyles();
  const frame = useFrameClassName(state);
  const { size, resize, disabled, root, textarea } = state;
  return {
    ...state,
    root: { ...root, className: mergeClasses(textareaClassNames.root, frame, root.className) },
    textarea: {
      ...textarea,
      className: mergeClasses(
        textareaClassNames.textarea,
        styles.textarea,
        styles[size],
        styles[resizeStyle[resize]],
        disabled && styles.disabled,
        textarea.className,
      ),
    },
  };
};
