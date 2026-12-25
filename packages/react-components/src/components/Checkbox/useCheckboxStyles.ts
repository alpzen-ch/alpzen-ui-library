'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createTransitionStyle } from '../../utilities/index.js';
import { useChoiceStyles } from '../shared/useChoiceStyles.js';
import type { CheckboxState } from './Checkbox.types.js';

export const checkboxClassNames = {
  root: 'alp-Checkbox',
  input: 'alp-Checkbox__input',
  indicator: 'alp-Checkbox__indicator',
  label: 'alp-Checkbox__label',
};

// Checked and mixed look the same. They are separate rules, because Griffel splits selectors at commas.
const useStyles = makeStyles({
  input: {
    ':enabled:not(:checked):not(:indeterminate) + .alp-Checkbox__indicator': {
      ...shorthands.borderColor(tokens.colorNeutralStrokeControl),
    },
    ':enabled:not(:checked):not(:indeterminate):active + .alp-Checkbox__indicator': {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
    },
    ':enabled:checked + .alp-Checkbox__indicator': {
      backgroundColor: tokens.colorBrandBackground,
      ...shorthands.borderColor(tokens.colorBrandBackground),
    },
    ':enabled:indeterminate + .alp-Checkbox__indicator': {
      backgroundColor: tokens.colorBrandBackground,
      ...shorthands.borderColor(tokens.colorBrandBackground),
    },
    ':enabled:checked:active + .alp-Checkbox__indicator': {
      backgroundColor: tokens.colorBrandBackgroundPressed,
      ...shorthands.borderColor(tokens.colorBrandBackgroundPressed),
    },
    ':enabled:indeterminate:active + .alp-Checkbox__indicator': {
      backgroundColor: tokens.colorBrandBackgroundPressed,
      ...shorthands.borderColor(tokens.colorBrandBackgroundPressed),
    },
    ':disabled + .alp-Checkbox__indicator': {
      color: tokens.colorNeutralForegroundDisabled,
      backgroundColor: tokens.colorNeutralBackgroundDisabled,
      ...shorthands.borderColor(tokens.colorNeutralForegroundDisabled),
    },
    '@media (hover: hover)': {
      ':enabled:not(:checked):not(:indeterminate):hover:not(:active) + .alp-Checkbox__indicator': {
        backgroundColor: tokens.colorSubtleBackgroundHover,
        ...shorthands.borderColor(tokens.colorNeutralStrokeAccessible),
      },
      ':enabled:checked:hover:not(:active) + .alp-Checkbox__indicator': {
        backgroundColor: tokens.colorBrandBackgroundHover,
        ...shorthands.borderColor(tokens.colorBrandBackgroundHover),
      },
      ':enabled:indeterminate:hover:not(:active) + .alp-Checkbox__indicator': {
        backgroundColor: tokens.colorBrandBackgroundHover,
        ...shorthands.borderColor(tokens.colorBrandBackgroundHover),
      },
    },
    '@media (forced-colors: active)': {
      ':enabled:checked + .alp-Checkbox__indicator': {
        color: 'HighlightText',
        backgroundColor: 'Highlight',
        forcedColorAdjust: 'none',
      },
      ':enabled:indeterminate + .alp-Checkbox__indicator': {
        color: 'HighlightText',
        backgroundColor: 'Highlight',
        forcedColorAdjust: 'none',
      },
      ':disabled + .alp-Checkbox__indicator': {
        color: 'GrayText',
        ...shorthands.borderColor('GrayText'),
      },
    },
    ':checked:not(:indeterminate) + .alp-Checkbox__indicator > svg:first-child': {
      opacity: 1,
      transform: 'scale(1)',
    },
    ':indeterminate + .alp-Checkbox__indicator > svg:last-child': {
      opacity: 1,
      transform: 'scale(1)',
    },
    width: '24px',
  },
  invalid: {
    ':enabled:not(:checked):not(:indeterminate) + .alp-Checkbox__indicator': {
      ...shorthands.borderColor(tokens.colorDangerForeground),
    },
    '@media (hover: hover)': {
      ':enabled:not(:checked):not(:indeterminate):hover:not(:active) + .alp-Checkbox__indicator': {
        ...shorthands.borderColor(tokens.colorDangerForeground),
      },
    },
  },
  indicator: {
    width: tokens.iconSizeSmall,
    height: tokens.iconSizeSmall,
    marginBlock: `calc((${tokens.controlHeightMedium} - ${tokens.iconSizeSmall}) / 2)`,
    color: tokens.colorNeutralForegroundOnBrand,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    borderRadius: tokens.borderRadiusXSmall,
    cornerShape: tokens.cornerShapeSmooth,
    '& > svg': {
      position: 'absolute',
      inset: '-1px',
      width: 'calc(100% + 2px)',
      height: 'calc(100% + 2px)',
      opacity: 0,
      transform: 'scale(0.6)',
      ...createTransitionStyle('opacity, transform', 'appear'),
    },
  },

  inputLarge: { width: '28px' },
  indicatorLarge: {
    width: tokens.iconSizeMedium,
    height: tokens.iconSizeMedium,
    marginBlock: `calc((${tokens.controlHeightLarge} - ${tokens.iconSizeMedium}) / 2)`,
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useCheckboxStyles = (state: CheckboxState): CheckboxState => {
  const styles = useStyles();
  const large = state.size === 'large';
  return useChoiceStyles(state, checkboxClassNames, {
    input: mergeClasses(styles.input, large && styles.inputLarge, state.invalid && styles.invalid),
    indicator: mergeClasses(styles.indicator, large && styles.indicatorLarge),
  });
};
