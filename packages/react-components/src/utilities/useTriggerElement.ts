'use client';

import { cloneElement, version } from 'react';
import type { ReactElement, Ref, SyntheticEvent } from 'react';
import { useMergedRefs } from './useMergedRefs.js';

type Props = Record<string, unknown>;
type Handler = (event: SyntheticEvent) => void;

// React 19 made the ref a normal prop. Reading the other place logs a warning in both versions.
const refIsProp = parseInt(version, 10) >= 19;
const getRef = (element: ReactElement): Ref<HTMLElement> | undefined =>
  (refIsProp ? (element.props as Props) : (element as unknown as Props)).ref as
    Ref<HTMLElement> | undefined;

/** Components such as `Tooltip` render their child, so the props have to go to that child. */
const isTrigger = (element: ReactElement) =>
  typeof element.type === 'function' && 'isTrigger' in element.type;

const getTarget = (element: ReactElement): ReactElement =>
  isTrigger(element) ? getTarget((element.props as Props).children as ReactElement) : element;

const replaceTarget = (element: ReactElement, props: Props): ReactElement =>
  isTrigger(element)
    ? cloneElement(
        element,
        undefined,
        replaceTarget((element.props as Props).children as ReactElement, props),
      )
    : cloneElement(element, props);

/**
 * Adds props to the element that opens an overlay. The event handlers of the element run first,
 * and can keep the overlay from reacting with `event.preventDefault()`.
 */
export const useTriggerElement = (
  element: ReactElement,
  props: Props,
  ref?: Ref<HTMLElement>,
): ReactElement => {
  const target = getTarget(element);
  const mergedRef = useMergedRefs(getRef(target), ref);
  const own = target.props as Props;
  const merged: Props = { ...props, ref: mergedRef };
  if (own.id !== undefined) {
    merged.id = own.id;
  }

  for (const [name, handler] of Object.entries(props)) {
    const ownHandler = own[name];
    if (typeof handler === 'function' && typeof ownHandler === 'function') {
      merged[name] = (event: SyntheticEvent) => {
        (ownHandler as Handler)(event);
        if (!event.defaultPrevented) {
          (handler as Handler)(event);
        }
      };
    }
  }
  return replaceTarget(element, merged);
};
