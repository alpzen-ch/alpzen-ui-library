'use client';

import { forwardRef } from 'react';
import { renderTabList } from './renderTabs.js';
import type { TabListProps } from './Tabs.types.js';
import { useTabList } from './useTabList.js';
import { useTabListStyles } from './useTabListStyles.js';

/**
 * Switches between views. Needs an `aria-label`. Connect each `Tab` with `aria-controls` to an
 * element with `role="tabpanel"`.
 */
export const TabList = forwardRef<HTMLDivElement, TabListProps>(function TabList(props, ref) {
  return renderTabList(useTabListStyles(useTabList(props, ref)));
});
