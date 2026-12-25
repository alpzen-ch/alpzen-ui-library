import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { ButtonState } from './Button.types.js';

/** Markup of the button. */
export const renderButton = ({ root, icon, iconPosition }: ButtonState): ReactElement | null =>
  renderSlot(
    root,
    iconPosition === 'before' && renderSlot(icon),
    root.children,
    iconPosition === 'after' && renderSlot(icon),
  );
