import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { CardProps, CardState } from './Card.types.js';

/** Resolves the props of the card, without styles. */
export const useCard = (props: CardProps, ref: Ref<HTMLElement>): CardState => {
  const { appearance = 'filled', size = 'medium', ...rest } = props;
  return {
    appearance,
    size,
    interactive: rest.as === 'a',
    root: slot.always({ ...rest, ref }, { elementType: 'div' }),
  };
};
