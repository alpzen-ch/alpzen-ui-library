'use client';

import { useSyncExternalStore } from 'react';

// Only filled by effects, so requests on a server do not share it.
let modals: readonly HTMLElement[] = [];
const listeners = new Set<() => void>();

const update = (next: readonly HTMLElement[]) => {
  modals = next;
  listeners.forEach((listener) => listener());
};

/** Registers an open modal window. Returns a function that removes it. */
export const addModal = (element: HTMLElement): (() => void) => {
  update([...modals, element]);
  return () => update(modals.filter((modal) => modal !== element));
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/**
 * The modal window in front. Everything outside of it is inert, so content that has to stay
 * usable is rendered into it.
 */
export const useTopModal = (): HTMLElement | undefined =>
  useSyncExternalStore(
    subscribe,
    () => modals.at(-1),
    () => undefined,
  );
