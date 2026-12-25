'use client';

import { forwardRef } from 'react';
import type { CardProps } from './Card.types.js';
import { renderCard } from './renderCard.js';
import { useCard } from './useCard.js';
import { useCardStyles } from './useCardStyles.js';

/** Raised surface that groups related content. With `as="a"` the whole card is a link. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(props, ref) {
  return renderCard(useCardStyles(useCard(props, ref)));
});
