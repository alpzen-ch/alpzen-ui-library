'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { useChoiceStyles } from '../shared/useChoiceStyles.js';
import type { RadioState } from './Radio.types.js';

export const radioClassNames = {
  root: 'alp-Radio',
  input: 'alp-Radio__input',
  indicator: 'alp-Radio__indicator',
  label: 'alp-Radio__label',
};

const useStyles = makeStyles({
  input: {
    ':enabled:not(:checked) + .alp-Radio__indicator': {
      ...shorthands.borderColor(tokens.colorNeutralStrokeControl),
    },
    ':enabled:not(:checked):active + .alp-Radio__indicator': {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
    },
    ':enabled:checked + .alp-Radio__indicator': {
      backgroundColor: tokens.colorBrandBackground,
      ...shorthands.borderColor(tokens.colorBrandBackground),
    },
    ':enabled:checked:active + .alp-Radio__indicator': {
      backgroundColor: tokens.colorBrandBackgroundPressed,
      ...shorthands.borderColor(tokens.colorBrandBackgroundPressed),
    },
    ':disabled + .alp-Radio__indicator': {
      color: tokens.colorNeutralForegroundDisabled,
      backgroundColor: tokens.colorNeutralBackgroundDisabled,
      ...shorthands.borderColor(tokens.colorNeutralForegroundDisabled),
    },
    '@media (hover: hover)': {
      ':enabled:not(:checked):hover:not(:active) + .alp-Radio__indicator': {
        backgroundColor: tokens.colorSubtleBackgroundHover,
        ...shorthands.borderColor(tokens.colorNeutralStrokeAccessible),
      },
      ':enabled:checked:hover:not(:active) + .alp-Radio__indicator': {
        backgroundColor: tokens.colorBrandBackgroundHover,
        ...shorthands.borderColor(tokens.colorBrandBackgroundHover),
      },
    },
    '@media (forced-colors: active)': {
      ':enabled:checked + .alp-Radio__indicator': {
        color: 'HighlightText',
        backgroundColor: 'Highlight',
        forcedColorAdjust: 'none',
      },
      ':disabled + .alp-Radio__indicator': {
        color: 'GrayText',
        ...shorthands.borderColor('GrayText'),
      },
    },
    ':checked + .alp-Radio__indicator::after': { transform: 'scale(1)' },
    width: '24px',
  },
  invalid: {
    ':enabled:not(:checked) + .alp-Radio__indicator': {
      ...shorthands.borderColor(tokens.colorDangerForeground),
    },
    '@media (hover: hover)': {
      ':enabled:not(:checked):hover:not(:active) + .alp-Radio__indicator': {
        ...shorthands.borderColor(tokens.colorDangerForeground),
      },
    },
  },
  indicator: {
    width: '16px',
    height: '16px',
    marginBlock: tokens.spacingS,
    color: tokens.colorNeutralForegroundOnBrand,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    borderRadius: tokens.borderRadiusCircular,
    '::after': {
      content: '""',
      position: 'absolute',
      inset: '4px',
      borderRadius: tokens.borderRadiusCircular,
      backgroundColor: 'currentColor',
      transform: 'scale(0)',
      transitionProperty: 'transform',
      transitionDuration: tokens.durationFast,
      transitionTimingFunction: tokens.curveDecelerate,
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
    },
  },

  inputLarge: { width: '28px' },
  indicatorLarge: {
    width: '20px',
    height: '20px',
    marginBlock: tokens.spacingMNudge,
    '::after': { inset: '5px' },
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useRadioStyles = (state: RadioState): RadioState => {
  const styles = useStyles();
  const large = state.size === 'large';
  return useChoiceStyles(state, radioClassNames, {
    input: mergeClasses(styles.input, large && styles.inputLarge, state.invalid && styles.invalid),
    indicator: mergeClasses(styles.indicator, large && styles.indicatorLarge),
  });
};
