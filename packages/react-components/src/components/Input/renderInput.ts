import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { InputState } from './Input.types.js';

/** Markup of the input. */
export const renderInput = ({
  root,
  input,
  contentBefore,
  contentAfter,
}: InputState): ReactElement | null =>
  renderSlot(root, renderSlot(contentBefore), renderSlot(input), renderSlot(contentAfter));
