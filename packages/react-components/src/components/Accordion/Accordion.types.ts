import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export type AccordionAppearance = 'divided' | 'cards';

export interface AccordionToggleData {
  /** Value of the item that was toggled. */
  value: string;
  /** Values of all items that are open now. */
  openItems: string[];
}

export interface AccordionProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onToggle'> {
  /** @default 'divided' */
  appearance?: AccordionAppearance;
  /** Allows several open items. @default false */
  multiple?: boolean;
  /** Allows closing the last open item. @default false */
  collapsible?: boolean;
  /** Open items, controlled. */
  openItems?: string | string[];
  /** Initially open items, uncontrolled. */
  defaultOpenItems?: string | string[];
  /** Called when a header is clicked, with the values of the open items. */
  onToggle?: (event: MouseEvent<HTMLButtonElement>, data: AccordionToggleData) => void;
}

export interface AccordionContextValue {
  appearance: AccordionAppearance;
  collapsible: boolean;
  openItems: string[];
  toggle: (event: MouseEvent<HTMLButtonElement>, value: string) => void;
}

export interface AccordionItemProps extends ComponentPropsWithoutRef<'div'> {
  /** Identifies the item in its `Accordion`. */
  value: string;
  /** @default false */
  disabled?: boolean;
}

export interface AccordionItemContextValue {
  value: string;
  open: boolean;
  disabled: boolean;
  headerId: string;
  panelId: string;
}

type HeadingElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface AccordionHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** Text of the header. */
  children?: ReactNode;
  /** Use the heading level that fits the page. @default 'div' */
  as?: 'div' | HeadingElement;
  /** Icon before the text. */
  icon?: Slot<'span'>;
  /** Icon that shows whether the item is open. */
  expandIcon?: Slot<'span'>;
  /** The button that opens and closes the item. */
  button?: Slot<'button'>;
}

export interface AccordionHeaderState {
  appearance: AccordionAppearance;
  open: boolean;
  disabled: boolean;
  root: ResolvedSlot<'div'>;
  button: ResolvedSlot<'button'>;
  icon: ResolvedSlot<'span'> | undefined;
  expandIcon: ResolvedSlot<'span'> | undefined;
}

export type AccordionPanelProps = ComponentPropsWithoutRef<'div'>;
