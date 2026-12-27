import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { SpinnerState } from './Spinner.types.js';

/** Markup of the spinner. */
export const renderSpinner = ({ root, indicator, label }: SpinnerState): ReactElement | null =>
  renderSlot(root, renderSlot(indicator), renderSlot(label));
