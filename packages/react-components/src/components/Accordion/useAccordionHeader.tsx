'use client';

import { useContext } from 'react';
import type { MouseEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { AccordionHeaderProps, AccordionHeaderState } from './Accordion.types.js';
import { AccordionContext, AccordionItemContext } from './AccordionContext.js';

const chevron = (
  <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor">
    <path d="m4 6 4 4 4-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Behavior and accessibility of the accordion header, without styles. */
export const useAccordionHeader = (
  { icon, expandIcon, button, children, ...rest }: AccordionHeaderProps,
  ref: Ref<HTMLDivElement>,
): AccordionHeaderState => {
  const { appearance, collapsible, openItems, toggle } = useContext(AccordionContext);
  const { value, open, disabled, headerId, panelId } = useContext(AccordionItemContext);
  const locked = open && !collapsible && openItems.length === 1;

  return {
    appearance,
    open,
    disabled,
    root: slot.always({ ...rest, children, ref }, { elementType: 'div' }),
    button: slot.always(button, {
      elementType: 'button',
      defaultProps: {
        type: 'button',
        id: headerId,
        disabled,
        'aria-expanded': open,
        'aria-controls': panelId,
        // The last open item cannot be closed.
        'aria-disabled': locked || undefined,
        onClick: (event: MouseEvent<HTMLButtonElement>) => toggle(event, value),
      },
    }),
    icon: slot.optional(icon, { elementType: 'span', defaultProps: { 'aria-hidden': true } }),
    expandIcon: slot.optional(expandIcon, {
      elementType: 'span',
      renderByDefault: true,
      defaultProps: { 'aria-hidden': true, children: chevron },
    }),
  };
};
