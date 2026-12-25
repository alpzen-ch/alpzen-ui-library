import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { AccordionHeaderState } from './Accordion.types.js';

/** Markup of the accordion header. */
export const renderAccordionHeader = ({
  root,
  button,
  icon,
  expandIcon,
}: AccordionHeaderState): ReactElement | null =>
  renderSlot(root, renderSlot(button, renderSlot(icon), root.children, renderSlot(expandIcon)));
