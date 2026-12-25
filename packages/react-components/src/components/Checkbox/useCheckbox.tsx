'use client';

import { useEffect, useRef } from 'react';
import type { Ref } from 'react';
import { useMergedRefs } from '../../utilities/index.js';
import { useFieldControlProps } from '../Field/index.js';
import { useChoice } from '../shared/useChoice.js';
import type { CheckboxProps, CheckboxState } from './Checkbox.types.js';

const icon = {
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const icons = (
  <>
    <svg {...icon}>
      <path d="m3.75 8.25 2.9 2.9 5.6-6.3" />
    </svg>
    <svg {...icon}>
      <path d="M4 8h8" />
    </svg>
  </>
);

/** Behavior of the checkbox, without styles. */
export const useCheckbox = (
  { checked, defaultChecked, onChange, ...props }: CheckboxProps,
  ref: Ref<HTMLInputElement>,
): CheckboxState => {
  const inputRef = useRef<HTMLInputElement>(null);
  const mergedRef = useMergedRefs(ref, inputRef);
  const mixed = checked === 'mixed';

  // HTML has no attribute for the mixed state.
  useEffect(() => {
    if (inputRef.current && defaultChecked === 'mixed') {
      inputRef.current.indeterminate = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the initial value counts
  }, []);
  useEffect(() => {
    if (inputRef.current && checked !== undefined) {
      inputRef.current.indeterminate = mixed;
    }
  }, [checked, mixed]);

  return useChoice(
    useFieldControlProps(props),
    {
      type: 'checkbox',
      ref: mergedRef,
      checked: mixed ? false : checked,
      defaultChecked: defaultChecked === 'mixed' ? false : defaultChecked,
      onChange: (event) => {
        const input = event.target;
        onChange?.(event, { checked: input.checked });
        // The browser ends the mixed state on click, but the parent decides.
        if (mixed) {
          input.indeterminate = true;
        }
      },
    },
    icons,
  );
};
