'use client';

import { makeStyles, mergeClasses, shorthands } from '@griffel/react';
import { forwardRef, useContext, useId, useMemo } from 'react';
import type { MouseEvent } from 'react';
import { tokens } from '../../theme/index.js';
import { useControllableState } from '../../utilities/index.js';
import type { AccordionItemProps, AccordionPanelProps, AccordionProps } from './Accordion.types.js';
import { AccordionContext, AccordionItemContext } from './AccordionContext.js';

export const accordionClassNames = {
  accordion: 'alp-Accordion',
  item: 'alp-AccordionItem',
  panel: 'alp-AccordionPanel',
};

const useStyles = makeStyles({
  accordion: {
    display: 'flex',
    flexDirection: 'column',
    fontFamily: tokens.fontFamilyBase,
    fontSize: tokens.fontSizeBase300,
    lineHeight: tokens.lineHeightBase300,
  },
  accordionCards: { gap: tokens.spacingS },

  itemDivided: {
    borderBottomWidth: tokens.strokeWidthThin,
    borderBottomStyle: 'solid',
    borderBottomColor: tokens.colorNeutralStroke2,
    ':last-child': { borderBottomColor: 'transparent' },
  },
  itemCards: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderRadius: tokens.borderRadiusLarge,
    cornerShape: tokens.cornerShapeSmooth,
    boxShadow: tokens.shadow2,
    ...shorthands.borderWidth(tokens.strokeWidthThin),
    ...shorthands.borderStyle('solid'),
    // Only visible in high contrast mode.
    ...shorthands.borderColor('transparent'),
    transitionProperty: 'box-shadow',
    transitionDuration: tokens.durationNormal,
  },
  // An open item comes closer to the light.
  itemCardsOpen: { boxShadow: tokens.shadow8 },

  // Animates between a height of zero and the height of the content.
  panel: {
    display: 'grid',
    gridTemplateRows: '0fr',
    opacity: 0,
    // Removes the closed content from the tab order and for screen readers.
    visibility: 'hidden',
    transitionProperty: 'grid-template-rows, opacity, visibility',
    transitionDuration: tokens.durationSlow,
    transitionTimingFunction: tokens.curveDecelerate,
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' },
  },
  panelOpen: { gridTemplateRows: '1fr', opacity: 1, visibility: 'visible' },
  clip: { minHeight: 0, overflow: 'hidden' },
  content: {
    paddingTop: tokens.spacingXXS,
    paddingBottom: tokens.spacingL,
    paddingInline: tokens.spacingM,
    color: tokens.colorNeutralForeground2,
  },
  contentCards: { paddingInline: tokens.spacingL },
});

const toArray = (items: string | string[]) => (Array.isArray(items) ? items : [items]);

/** Sections that open and close. */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  {
    appearance = 'divided',
    multiple = false,
    collapsible = false,
    openItems: controlledItems,
    defaultOpenItems = [],
    onToggle,
    className,
    ...rest
  },
  ref,
) {
  const styles = useStyles();
  const [items, setItems] = useControllableState({
    value: controlledItems,
    defaultValue: defaultOpenItems,
  });

  const context = useMemo(() => {
    const openItems = toArray(items);
    const toggle = (event: MouseEvent<HTMLButtonElement>, value: string) => {
      const open = openItems.includes(value);
      if (open && !collapsible && openItems.length === 1) {
        return;
      }
      const next = open
        ? openItems.filter((item) => item !== value)
        : multiple
          ? [...openItems, value]
          : [value];
      setItems(next);
      onToggle?.(event, { value, openItems: next });
    };
    return { appearance, collapsible, openItems, toggle };
  }, [appearance, collapsible, items, multiple, onToggle, setItems]);

  return (
    <AccordionContext.Provider value={context}>
      <div
        {...rest}
        ref={ref}
        className={mergeClasses(
          accordionClassNames.accordion,
          styles.accordion,
          appearance === 'cards' && styles.accordionCards,
          className,
        )}
      />
    </AccordionContext.Provider>
  );
});

/** One section with an `AccordionHeader` and an `AccordionPanel`. */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(function AccordionItem(
  { value, disabled = false, className, ...rest },
  ref,
) {
  const styles = useStyles();
  const { appearance, openItems } = useContext(AccordionContext);
  const open = openItems.includes(value);
  const id = useId();
  const context = useMemo(
    () => ({ value, open, disabled, headerId: `${id}header`, panelId: `${id}panel` }),
    [value, open, disabled, id],
  );

  return (
    <AccordionItemContext.Provider value={context}>
      <div
        {...rest}
        ref={ref}
        className={mergeClasses(
          accordionClassNames.item,
          appearance === 'cards' ? styles.itemCards : styles.itemDivided,
          appearance === 'cards' && open && styles.itemCardsOpen,
          className,
        )}
      />
    </AccordionItemContext.Provider>
  );
});

/** Content of an `AccordionItem`. Stays mounted while closed, so it keeps its state. */
export const AccordionPanel = forwardRef<HTMLDivElement, AccordionPanelProps>(
  function AccordionPanel({ className, children, ...rest }, ref) {
    const styles = useStyles();
    const { appearance } = useContext(AccordionContext);
    const { open, headerId, panelId } = useContext(AccordionItemContext);
    return (
      <div
        id={panelId}
        role="group"
        aria-labelledby={headerId}
        {...rest}
        ref={ref}
        className={mergeClasses(
          accordionClassNames.panel,
          styles.panel,
          open && styles.panelOpen,
          className,
        )}
      >
        <div className={styles.clip}>
          <div
            className={mergeClasses(styles.content, appearance === 'cards' && styles.contentCards)}
          >
            {children}
          </div>
        </div>
      </div>
    );
  },
);
