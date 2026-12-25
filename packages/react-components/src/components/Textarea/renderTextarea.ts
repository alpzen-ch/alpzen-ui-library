import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { TextareaState } from './Textarea.types.js';

/** Markup of the textarea. */
export const renderTextarea = ({ root, textarea }: TextareaState): ReactElement | null =>
  renderSlot(root, renderSlot(textarea));
