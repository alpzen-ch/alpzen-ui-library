'use client';

import { forwardRef } from 'react';
import type { MenuItemProps } from './MenuItem.types.js';
import { renderMenuItem } from './renderMenuItem.js';
import { useMenuItem } from './useMenuItem.js';
import { useMenuItemStyles } from './useMenuItemStyles.js';

/** One action of a menu. Closes the menu, unless `onClick` calls `event.preventDefault()`. */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(props, ref) {
  return renderMenuItem(useMenuItemStyles(useMenuItem(props, ref)));
});
