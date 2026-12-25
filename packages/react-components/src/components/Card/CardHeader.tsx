'use client';

import { forwardRef } from 'react';
import type { CardHeaderProps } from './Card.types.js';
import { renderCardHeader } from './renderCard.js';
import { useCardHeader } from './useCardHeader.js';
import { useCardHeaderStyles } from './useCardHeaderStyles.js';

/** Title, description and actions at the top of a card. */
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  function CardHeader(props, ref) {
    return renderCardHeader(useCardHeaderStyles(useCardHeader(props, ref)));
  },
);
