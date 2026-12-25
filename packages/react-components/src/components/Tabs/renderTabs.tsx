import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import { TabListContext } from './TabListContext.js';
import type { TabListState, TabState } from './Tabs.types.js';

/** Markup of the tab list. */
export const renderTabList = ({ root, indicator, context }: TabListState): ReactElement => (
  <TabListContext.Provider value={context}>
    {renderSlot(root, renderSlot(indicator), root.children)}
  </TabListContext.Provider>
);

/** Markup of the tab. */
export const renderTab = ({ root, icon }: TabState): ReactElement | null =>
  renderSlot(root, renderSlot(icon), root.children);
