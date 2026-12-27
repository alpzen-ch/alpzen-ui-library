import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { ToastState } from './Toast.types.js';

/** Markup of the toast. */
export const renderToast = ({
  root,
  icon,
  title,
  body,
  action,
  dismissButton,
  textClassName,
}: ToastState & { textClassName?: string }): ReactElement | null =>
  renderSlot(
    root,
    renderSlot(icon),
    <div className={textClassName}>
      {renderSlot(title)}
      {renderSlot(body)}
    </div>,
    renderSlot(action),
    renderSlot(dismissButton),
  );
