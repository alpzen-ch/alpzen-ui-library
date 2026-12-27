import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { AvatarProps, AvatarState } from './Avatar.types.js';

/** First letter of the first and last word. Additions in brackets do not count. */
export const getInitials = (name: string): string => {
  const words = name
    .replace(/[([{].*?[)\]}]/g, ' ')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word));
  const used = words.length > 1 ? [words[0], words.at(-1)] : words;
  return used
    .map((word) => word?.match(/[\p{L}\p{N}]\p{M}*/u)?.[0] ?? '')
    .join('')
    .toUpperCase();
};

/** Resolves the props of the avatar, without styles. */
export const useAvatar = (
  {
    name,
    image,
    initials,
    size = 'medium',
    shape = 'circular',
    color = 'neutral',
    ...rest
  }: AvatarProps,
  ref: Ref<HTMLSpanElement>,
): AvatarState => {
  const isNamed = Boolean(name || rest['aria-label'] || rest['aria-labelledby']);
  return {
    size,
    shape,
    color,
    root: slot.always(
      // Without a name it is a decoration, for example next to the name as text.
      {
        ...(isNamed ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true }),
        ...rest,
        ref,
      },
      { elementType: 'span' },
    ),
    initials: slot.optional(initials, {
      elementType: 'span',
      renderByDefault: Boolean(name),
      defaultProps: { 'aria-hidden': true, children: name && getInitials(name) },
    }),
    // An empty `alt` also hides the broken image symbol, so that the initials stay visible.
    image: slot.optional(image, { elementType: 'img', defaultProps: { alt: '' } }),
  };
};
