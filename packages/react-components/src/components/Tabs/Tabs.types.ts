import type { ComponentPropsWithoutRef, SyntheticEvent } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export type TabAppearance = 'underline' | 'segmented';
export type TabSize = 'small' | 'medium' | 'large';

export interface TabSelectData {
  /** Value of the selected tab. */
  value: string;
}

export interface TabListProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onSelect'> {
  /** @default 'underline' */
  appearance?: TabAppearance;
  /** @default 'medium' */
  size?: TabSize;
  /** Stacks the tabs. @default false */
  vertical?: boolean;
  /** Value of the selected tab, controlled. */
  selectedValue?: string;
  /** Value of the initially selected tab, uncontrolled. */
  defaultSelectedValue?: string;
  /** Called when the visitor selects a tab. Its value is in `data.value`. */
  onTabSelect?: (event: SyntheticEvent, data: TabSelectData) => void;
  /** Selects tabs already with the arrow keys. Use it if the panels show instantly. */
  selectTabOnFocus?: boolean;
  /** Moving highlight of the selected tab. */
  indicator?: Slot<'span'>;
}

export interface TabListState {
  appearance: TabAppearance;
  size: TabSize;
  vertical: boolean;
  context: TabListContextValue;
  root: ResolvedSlot<'div'>;
  indicator: ResolvedSlot<'span'> | undefined;
}

export interface TabListContextValue {
  appearance: TabAppearance;
  size: TabSize;
  vertical: boolean;
  selectTabOnFocus: boolean;
  selectedValue: string | undefined;
  selectTab: (event: SyntheticEvent, value: string) => void;
}

export interface TabProps extends Omit<ComponentPropsWithoutRef<'button'>, 'value'> {
  /** Identifies the tab in its `TabList`. */
  value: string;
  /** Icon before the text. */
  icon?: Slot<'span'>;
}

export interface TabState extends Pick<TabListContextValue, 'appearance' | 'size' | 'vertical'> {
  selected: boolean;
  disabled: boolean;
  root: ResolvedSlot<'button'>;
  icon: ResolvedSlot<'span'> | undefined;
}
