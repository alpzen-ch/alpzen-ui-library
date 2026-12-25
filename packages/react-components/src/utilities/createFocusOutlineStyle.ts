import type { GriffelStyle } from '@griffel/react';
import { tokens } from '../theme/index.js';

/** Keyboard focus ring, separated from the element by a gap so it stands out on any fill. */
export const createFocusOutlineStyle = (): GriffelStyle => ({
  ':focus-visible': {
    outlineWidth: tokens.strokeWidthThick,
    outlineStyle: 'solid',
    outlineColor: tokens.colorStrokeFocus,
    outlineOffset: '2px',
  },
});
