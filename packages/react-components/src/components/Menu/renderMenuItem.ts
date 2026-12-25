import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { MenuItemState } from './MenuItem.types.js';

/** Markup of the menu item. */
export const renderMenuItem = ({
  root,
  icon,
  content,
  secondaryContent,
}: MenuItemState): ReactElement | null =>
  renderSlot(root, renderSlot(icon), renderSlot(content), renderSlot(secondaryContent));
