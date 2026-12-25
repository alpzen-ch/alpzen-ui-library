'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens, typography } from '../../theme/index.js';
import type { FieldState } from './Field.types.js';

export const fieldClassNames = {
  root: 'alp-Field',
  label: 'alp-Field__label',
  hint: 'alp-Field__hint',
  validationMessage: 'alp-Field__validationMessage',
  validationIcon: 'alp-Field__validationIcon',
};

const useStyles = makeStyles({
  root: {
    display: 'grid',
    // Lets controls shrink below their natural width.
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    rowGap: tokens.spacingXS,
    minWidth: 0,
    fontFamily: tokens.fontFamilyBase,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
    color: tokens.colorNeutralForeground1,
  },
  horizontal: {
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
    columnGap: tokens.spacingL,
    '& > *': { gridColumnStart: '2' },
  },
  label: { justifySelf: 'start', ...typography.label },
  // In line with the text of a medium control.
  labelHorizontal: {
    gridColumnStart: '1',
    gridRowStart: '1',
    paddingBlock: `calc((${tokens.controlHeightMedium} - ${tokens.lineHeightBase300}) / 2)`,
  },
  required: { color: tokens.colorDangerForeground },
  message: {
    ...typography.caption,
    color: tokens.colorNeutralForeground3,
  },
  validationMessage: { display: 'flex', gap: tokens.spacingXS },
  none: {},
  error: { color: tokens.colorDangerForeground },
  warning: { color: tokens.colorWarningForeground },
  success: { color: tokens.colorSuccessForeground },
  icon: {
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
    height: tokens.lineHeightBase200,
    fontSize: tokens.iconSizeSmall,
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useFieldStyles = (state: FieldState): FieldState => {
  const styles = useStyles();
  const { label, hint, validationMessage, validationIcon, validationState } = state;
  const horizontal = state.orientation === 'horizontal';
  return {
    ...state,
    requiredClassName: styles.required,
    root: {
      ...state.root,
      className: mergeClasses(
        fieldClassNames.root,
        styles.root,
        horizontal && styles.horizontal,
        state.root.className,
      ),
    },
    label: label && {
      ...label,
      className: mergeClasses(
        fieldClassNames.label,
        styles.label,
        horizontal && styles.labelHorizontal,
        label.className,
      ),
    },
    hint: hint && {
      ...hint,
      className: mergeClasses(fieldClassNames.hint, styles.message, hint.className),
    },
    validationMessage: validationMessage && {
      ...validationMessage,
      className: mergeClasses(
        fieldClassNames.validationMessage,
        styles.message,
        styles.validationMessage,
        styles[validationState],
        validationMessage.className,
      ),
    },
    validationIcon: validationIcon && {
      ...validationIcon,
      className: mergeClasses(
        fieldClassNames.validationIcon,
        styles.icon,
        validationIcon.className,
      ),
    },
  };
};
