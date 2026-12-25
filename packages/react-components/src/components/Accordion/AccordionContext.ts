'use client';

import { createContext } from 'react';
import type { AccordionContextValue, AccordionItemContextValue } from './Accordion.types.js';

export const AccordionContext = createContext<AccordionContextValue>({
  appearance: 'divided',
  collapsible: false,
  openItems: [],
  toggle: () => undefined,
});

export const AccordionItemContext = createContext<AccordionItemContextValue>({
  value: '',
  open: false,
  disabled: false,
  headerId: '',
  panelId: '',
});
