import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { ProgressBarState } from './ProgressBar.types.js';

/** Markup of the progress bar. */
export const renderProgressBar = ({ root, bar }: ProgressBarState): ReactElement | null =>
  renderSlot(root, renderSlot(bar));
