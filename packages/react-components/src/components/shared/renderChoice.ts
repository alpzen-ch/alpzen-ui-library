import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { ChoiceState } from './choice.types.js';

/** Markup of a checkbox, radio or switch. The indicator follows the input, which styles it. */
export const renderChoice = ({ root, input, indicator, label }: ChoiceState): ReactElement | null =>
  renderSlot(root, renderSlot(input), renderSlot(indicator), renderSlot(label));
