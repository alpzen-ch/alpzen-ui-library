import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { MessageBarState } from './MessageBar.types.js';

/** Markup of the message bar. */
export const renderMessageBar = ({
  root,
  icon,
  content,
  title,
  actions,
  dismissButton,
}: MessageBarState): ReactElement | null =>
  renderSlot(
    root,
    renderSlot(icon),
    renderSlot(content, renderSlot(title), content.children),
    renderSlot(actions),
    renderSlot(dismissButton),
  );
