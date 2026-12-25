'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import {
  createFocusOutlineStyle,
  createHoverStyle,
  createTransitionStyle,
} from '../../utilities/index.js';
import type { CardState } from './Card.types.js';

export const cardClassNames = { root: 'alp-Card' };

const useStyles = makeStyles({
  base: {
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    minWidth: 0,
    color: tokens.colorNeutralForeground1,
    cornerShape: tokens.cornerShapeSmooth,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
  },

  filled: {
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.elevationCard,
    // Only visible in high contrast mode.
    ...shorthands.borderColor('transparent'),
  },
  outline: {
    backgroundColor: 'transparent',
    ...shorthands.borderColor(tokens.colorNeutralStroke1),
  },
  sunken: {
    backgroundColor: tokens.colorNeutralBackgroundNested,
    boxShadow: tokens.elevationSunken,
    ...shorthands.borderColor('transparent'),
  },
  subtle: {
    backgroundColor: 'transparent',
    ...shorthands.borderColor('transparent'),
  },

  small: {
    padding: tokens.surfacePaddingSmall,
    gap: tokens.surfaceGapSmall,
    borderRadius: tokens.borderRadiusLarge,
  },
  medium: {
    padding: tokens.surfacePaddingMedium,
    gap: tokens.surfaceGapMedium,
    borderRadius: tokens.borderRadiusXLarge,
  },
  large: {
    padding: tokens.surfacePaddingLarge,
    gap: tokens.surfaceGapLarge,
    borderRadius: tokens.borderRadiusXLarge,
  },

  interactive: {
    textDecorationLine: 'none',
    cursor: 'pointer',
    ...createTransitionStyle('background-color, border-color, box-shadow, transform'),
  },
  focus: createFocusOutlineStyle(),
  interactiveFilled: {
    ...createHoverStyle({
      boxShadow: tokens.elevationRaised,
      '@media (prefers-reduced-motion: no-preference)': { transform: 'translateY(-1px)' },
    }),
    ':active': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      boxShadow: tokens.elevationCard,
      transitionDuration: tokens.durationUltraFast,
    },
  },
  interactiveFlat: {
    ...createHoverStyle({ backgroundColor: tokens.colorSubtleBackgroundHover }),
    ':active': {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
      transitionDuration: tokens.durationUltraFast,
    },
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useCardStyles = (state: CardState): CardState => {
  const styles = useStyles();
  const { appearance, size, interactive } = state;
  return {
    ...state,
    root: {
      ...state.root,
      className: mergeClasses(
        cardClassNames.root,
        styles.base,
        styles[appearance],
        styles[size],
        interactive && styles.interactive,
        interactive && styles.focus,
        interactive &&
          (appearance === 'filled' ? styles.interactiveFilled : styles.interactiveFlat),
        state.root.className,
      ),
    },
  };
};
