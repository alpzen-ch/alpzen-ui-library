'use client';

import { forwardRef } from 'react';
import { renderTab } from './renderTabs.js';
import type { TabProps } from './Tabs.types.js';
import { useTab } from './useTab.js';
import { useTabStyles } from './useTabStyles.js';

/** One tab of a `TabList`. */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(props, ref) {
  return renderTab(useTabStyles(useTab(props, ref)));
});
