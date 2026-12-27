import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { AvatarState } from './Avatar.types.js';

/** Markup of the avatar. */
export const renderAvatar = ({ root, initials, image }: AvatarState): ReactElement | null =>
  renderSlot(root, renderSlot(initials), renderSlot(image));
