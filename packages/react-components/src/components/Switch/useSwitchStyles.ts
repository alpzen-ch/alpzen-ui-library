'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import { createTransitionStyle } from '../../utilities/index.js';
import { useChoiceStyles } from '../shared/useChoiceStyles.js';
import type { SwitchState } from './Switch.types.js';

export const switchClassNames = {
  root: 'alp-Switch',
  input: 'alp-Switch__input',
  indicator: 'alp-Switch__indicator',
  label: 'alp-Switch__label',
};

const useStyles = makeStyles({
  input: {
    width: '44px',
    ':enabled:not(:checked):active + .alp-Switch__indicator': {
      backgroundColor: tokens.colorNeutralTrackPressed,
    },
    ':enabled:checked + .alp-Switch__indicator': { backgroundColor: tokens.colorBrandBackground },
    ':enabled:checked:active + .alp-Switch__indicator': {
      backgroundColor: tokens.colorBrandBackgroundPressed,
    },
    ':disabled + .alp-Switch__indicator': {
      backgroundColor: tokens.colorNeutralForegroundDisabled,
    },
    // Griffel mirrors the direction in RTL.
    ':checked + .alp-Switch__indicator::after': { transform: 'translateX(16px)' },
    '@media (hover: hover)': {
      ':enabled:not(:checked):hover:not(:active) + .alp-Switch__indicator': {
        backgroundColor: tokens.colorNeutralTrackHover,
      },
      ':enabled:checked:hover:not(:active) + .alp-Switch__indicator': {
        backgroundColor: tokens.colorBrandBackgroundHover,
      },
    },
    '@media (forced-colors: active)': {
      ':enabled:checked + .alp-Switch__indicator': { backgroundColor: 'Highlight' },
      ':disabled + .alp-Switch__indicator': { ...shorthands.borderColor('GrayText') },
    },
  },
  invalid: {
    ':enabled:not(:checked) + .alp-Switch__indicator': {
      ...shorthands.borderColor(tokens.colorDangerForeground),
    },
  },
  indicator: {
    width: '36px',
    height: tokens.iconSizeMedium,
    marginBlock: `calc((${tokens.controlHeightMedium} - ${tokens.iconSizeMedium}) / 2)`,
    backgroundColor: tokens.colorNeutralTrack,
    borderRadius: tokens.borderRadiusCircular,
    // Visible with an error and in high contrast mode.
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    ...shorthands.borderColor('transparent'),
    '::after': {
      content: '""',
      position: 'absolute',
      top: '1px',
      insetInlineStart: '1px',
      width: tokens.iconSizeSmall,
      height: tokens.iconSizeSmall,
      borderRadius: tokens.borderRadiusCircular,
      backgroundColor: tokens.colorNeutralForegroundOnBrand,
      boxShadow: tokens.elevationControl,
      ...createTransitionStyle('transform', 'move'),
      '@media (forced-colors: active)': { backgroundColor: 'ButtonText' },
    },
  },

  inputLarge: {
    width: '52px',
    ':checked + .alp-Switch__indicator::after': { transform: 'translateX(20px)' },
  },
  indicatorLarge: {
    width: '44px',
    height: tokens.iconSizeLarge,
    marginBlock: `calc((${tokens.controlHeightLarge} - ${tokens.iconSizeLarge}) / 2)`,
    '::after': { width: tokens.iconSizeMedium, height: tokens.iconSizeMedium },
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useSwitchStyles = (state: SwitchState): SwitchState => {
  const styles = useStyles();
  const large = state.size === 'large';
  return useChoiceStyles(state, switchClassNames, {
    input: mergeClasses(styles.input, large && styles.inputLarge, state.invalid && styles.invalid),
    indicator: mergeClasses(styles.indicator, large && styles.indicatorLarge),
  });
};
