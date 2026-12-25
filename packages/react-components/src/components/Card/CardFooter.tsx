'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { forwardRef } from 'react';
import { tokens } from '../../theme/index.js';
import type { CardFooterProps } from './Card.types.js';

export const cardFooterClassNames = { root: 'alp-CardFooter' };

const useStyles = makeStyles({
  root: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: tokens.spacingS },
});

/** Row of actions at the bottom of a card. */
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, ...rest },
  ref,
) {
  const styles = useStyles();
  return (
    <div
      {...rest}
      ref={ref}
      className={mergeClasses(cardFooterClassNames.root, styles.root, className)}
    />
  );
});
