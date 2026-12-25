'use client';

import { useMemo } from 'react';
import type { Ref, RefCallback } from 'react';

const mergeRefs = <T>(refs: readonly (Ref<T> | undefined)[]): RefCallback<T> => {
  let cleanups: ((() => void) | undefined)[] = [];

  return (node) => {
    // Cleanups are run here rather than returned, because React 18 does not support them.
    const previous = cleanups;
    cleanups = refs.map((ref, index) => {
      const cleanup = previous[index];
      if (node === null && cleanup) {
        cleanup();
      } else if (typeof ref === 'function') {
        const result = ref(node);
        return typeof result === 'function' ? result : undefined;
      } else if (ref) {
        ref.current = node;
      }
      return undefined;
    });
  };
};

/** Combines several refs into one, for example a forwarded ref and an internal one. */
export const useMergedRefs = <T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> =>
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo -- the refs are the dependencies
  useMemo(() => mergeRefs(refs), refs);
