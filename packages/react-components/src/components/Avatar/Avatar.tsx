'use client';

import { forwardRef } from 'react';
import type { AvatarProps } from './Avatar.types.js';
import { renderAvatar } from './renderAvatar.js';
import { useAvatar } from './useAvatar.js';
import { useAvatarStyles } from './useAvatarStyles.js';

/** Picture or initials of a person or company. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(props, ref) {
  return renderAvatar(useAvatarStyles(useAvatar(props, ref)));
});
