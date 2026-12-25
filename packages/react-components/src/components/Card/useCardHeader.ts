import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { CardHeaderProps, CardHeaderState } from './Card.types.js';

const div = { elementType: 'div' } as const;

/** Resolves the slots of the card header, without styles. */
export const useCardHeader = (
  { image, header, description, action, ...rest }: CardHeaderProps,
  ref: Ref<HTMLDivElement>,
): CardHeaderState => ({
  root: slot.always({ ...rest, ref }, div),
  image: slot.optional(image, div),
  header: slot.optional(header, div),
  description: slot.optional(description, div),
  action: slot.optional(action, div),
});
