'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '../../theme/index.js';
import type { CardHeaderState } from './Card.types.js';

export const cardHeaderClassNames = {
  root: 'alp-CardHeader',
  image: 'alp-CardHeader__image',
  header: 'alp-CardHeader__header',
  description: 'alp-CardHeader__description',
  action: 'alp-CardHeader__action',
};

const useStyles = makeStyles({
  root: {
    display: 'grid',
    gridTemplateColumns: 'auto minmax(0, 1fr) auto',
    alignItems: 'center',
  },
  image: {
    display: 'inline-flex',
    gridColumnStart: '1',
    gridRowStart: '1',
    gridRowEnd: 'span 2',
    marginInlineEnd: tokens.spacingM,
  },
  header: {
    gridColumnStart: '2',
    margin: 0,
    color: tokens.colorNeutralForeground1,
    fontSize: tokens.fontSizeBase400,
    lineHeight: tokens.lineHeightBase400,
    fontWeight: tokens.fontWeightSemibold,
    letterSpacing: '-0.01em',
  },
  description: { gridColumnStart: '2', color: tokens.colorNeutralForeground3 },
  action: {
    display: 'flex',
    gap: tokens.spacingS,
    gridColumnStart: '3',
    gridRowStart: '1',
    gridRowEnd: 'span 2',
    marginInlineStart: tokens.spacingM,
  },
});

/** Returns the state with the class names of the Alpzen design added. */
export const useCardHeaderStyles = (state: CardHeaderState): CardHeaderState => {
  const styles = useStyles();
  const withClass = <Name extends 'image' | 'header' | 'description' | 'action'>(name: Name) => {
    const current = state[name];
    return (
      current && {
        ...current,
        className: mergeClasses(cardHeaderClassNames[name], styles[name], current.className),
      }
    );
  };
  return {
    root: {
      ...state.root,
      className: mergeClasses(cardHeaderClassNames.root, styles.root, state.root.className),
    },
    image: withClass('image'),
    header: withClass('header'),
    description: withClass('description'),
    action: withClass('action'),
  };
};
