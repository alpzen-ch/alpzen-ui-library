'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { useEffect, useId, useRef } from 'react';
import type { PointerEvent, ReactElement, SyntheticEvent } from 'react';
import { tokens, typography } from '../../theme/index.js';
import {
  renderSlot,
  slot,
  useControllableState,
  useMergedRefs,
  useTriggerElement,
} from '../../utilities/index.js';
import type { Slot } from '../../utilities/index.js';
import { appear, floatingSurface, popoverReset } from '../shared/floatingStyles.js';
import { usePopover } from '../shared/usePopover.js';
import type { Positioning } from '../shared/usePopover.js';

export const tooltipClassNames = { content: 'alp-Tooltip__content' };

export interface TooltipOnVisibleChangeData {
  visible: boolean;
}

export interface TooltipProps {
  /** One element that can have a `ref` and be focused, such as a `Button`. */
  children: ReactElement;
  /** The short text. */
  content: Slot<'div'>;
  /**
   * What the tooltip is for screen readers: the `label` of an icon button, a `description` in
   * addition to the visible label, or `inaccessible` when the page already says the same.
   */
  relationship: 'label' | 'description' | 'inaccessible';
  /** @default 'above' */
  positioning?: Positioning;
  /** Milliseconds until the tooltip appears under the pointer. @default 250 */
  showDelay?: number;
  /** Milliseconds to move the pointer onto the tooltip. @default 150 */
  hideDelay?: number;
  /** Whether the tooltip shows, if you keep the state yourself. */
  visible?: boolean;
  /** Whether the tooltip shows at the start, if it keeps its own state. */
  defaultVisible?: boolean;
  /** Called when the tooltip wants to show or hide. The new state is in `data.visible`. */
  onVisibleChange?: (
    event: SyntheticEvent | KeyboardEvent | undefined,
    data: TooltipOnVisibleChangeData,
  ) => void;
}

const useStyles = makeStyles({
  content: {
    ...popoverReset,
    ...floatingSurface,
    ...typography.caption,
    maxWidth: '260px',
    padding: `${tokens.spacingSNudge} ${tokens.spacingMNudge}`,
    overflowWrap: 'break-word',
    whiteSpace: 'normal',
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.elevationDropdown,
    ...appear({}),
  },
});

/** Short text about an element, shown on hover and keyboard focus. */
export const Tooltip = ({
  children,
  content,
  relationship,
  positioning = 'above',
  showDelay = 250,
  hideDelay = 150,
  visible: controlledVisible,
  defaultVisible = false,
  onVisibleChange,
}: TooltipProps): ReactElement => {
  const styles = useStyles();
  const id = `${useId()}tooltip`;
  const anchorRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [visible, setVisible] = useControllableState({
    value: controlledVisible,
    defaultValue: defaultVisible,
  });
  const { setPopover, popoverProps } = usePopover({ open: visible, anchorRef, positioning });

  const change = (event: SyntheticEvent | KeyboardEvent, next: boolean, delay = 0) => {
    clearTimeout(timer.current);
    const apply = () => {
      if (next !== visible) {
        setVisible(next);
        onVisibleChange?.(event, { visible: next });
      }
    };
    if (delay) {
      timer.current = setTimeout(apply, delay);
    } else {
      apply();
    }
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const closeOnEscape = useRef<(event: KeyboardEvent) => void>(undefined);
  useEffect(() => {
    closeOnEscape.current = (event) => {
      if (event.key === 'Escape') {
        // Only closes the tooltip, not the dialog around it.
        event.preventDefault();
        event.stopPropagation();
        change(event, false);
      }
    };
  });
  useEffect(() => {
    if (!visible) {
      return undefined;
    }
    const listener = (event: KeyboardEvent) => closeOnEscape.current?.(event);
    document.addEventListener('keydown', listener, true);
    return () => document.removeEventListener('keydown', listener, true);
  }, [visible]);

  const resolved = slot.always(content, { elementType: 'div' });
  const text = typeof resolved.children === 'string' ? resolved.children : undefined;
  const reference =
    relationship === 'description'
      ? { 'aria-describedby': id }
      : relationship === 'label'
        ? text === undefined
          ? { 'aria-labelledby': id }
          : { 'aria-label': text }
        : {};
  // Screen readers also read a hidden element when another one refers to it.
  const isReferenced = 'aria-describedby' in reference || 'aria-labelledby' in reference;

  const trigger = useTriggerElement(
    children,
    {
      ...reference,
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType !== 'touch') change(event, true, showDelay);
      },
      onPointerLeave: (event: PointerEvent) => change(event, false, hideDelay),
      onPointerDown: (event: PointerEvent) => change(event, false),
      onFocus: (event: SyntheticEvent<HTMLElement>) => {
        if (event.currentTarget.matches(':focus-visible')) change(event, true);
      },
      onBlur: (event: SyntheticEvent) => change(event, false),
    },
    anchorRef,
  );
  const ref = useMergedRefs(resolved.ref, setPopover);

  return (
    <>
      {trigger}
      {(visible || isReferenced) &&
        // eslint-disable-next-line react-hooks/refs -- only the event handlers read the timer
        renderSlot({
          ...resolved,
          ...popoverProps,
          id,
          role: 'tooltip',
          ref,
          className: mergeClasses(tooltipClassNames.content, styles.content, resolved.className),
          style: { ...popoverProps.style, ...resolved.style },
          // The pointer can move onto the tooltip, for example to select its text.
          onPointerEnter: () => clearTimeout(timer.current),
          onPointerLeave: (event: PointerEvent) => change(event, false, hideDelay),
        })}
    </>
  );
};

Tooltip.isTrigger = true;
