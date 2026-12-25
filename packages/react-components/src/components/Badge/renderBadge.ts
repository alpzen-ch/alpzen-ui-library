import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { BadgeState } from './Badge.types.js';

/** Markup of the badge. */
export const renderBadge = ({ root, icon }: BadgeState): ReactElement | null =>
  renderSlot(root, renderSlot(icon), root.children);
