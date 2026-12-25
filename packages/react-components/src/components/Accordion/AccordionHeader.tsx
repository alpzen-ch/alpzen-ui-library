'use client';

import { forwardRef } from 'react';
import type { AccordionHeaderProps } from './Accordion.types.js';
import { renderAccordionHeader } from './renderAccordionHeader.js';
import { useAccordionHeader } from './useAccordionHeader.js';
import { useAccordionHeaderStyles } from './useAccordionHeaderStyles.js';

/** Title that opens and closes its `AccordionItem`. */
export const AccordionHeader = forwardRef<HTMLDivElement, AccordionHeaderProps>(
  function AccordionHeader(props, ref) {
    return renderAccordionHeader(useAccordionHeaderStyles(useAccordionHeader(props, ref)));
  },
);
