'use client';

import { createContext } from 'react';
import type { TabListContextValue } from './Tabs.types.js';

export const TabListContext = createContext<TabListContextValue>({
  appearance: 'underline',
  size: 'medium',
  vertical: false,
  selectTabOnFocus: false,
  selectedValue: undefined,
  selectTab: () => undefined,
});
