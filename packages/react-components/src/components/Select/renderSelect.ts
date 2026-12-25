import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { SelectState } from './Select.types.js';

/** Markup of the select. */
export const renderSelect = ({ root, select, icon }: SelectState): ReactElement | null =>
  renderSlot(root, renderSlot(select), renderSlot(icon));
