'use client';

import type { ChangeEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { useFieldControlProps } from '../Field/index.js';
import type { SelectProps, SelectState } from './Select.types.js';

const chevron = (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m4 6 4 4 4-4" />
  </svg>
);

/** Behavior of the select, without styles. */
export const useSelect = (
  {
    appearance = 'outline',
    size = 'medium',
    icon,
    root,
    select,
    className,
    style,
    onChange,
    ...native
  }: SelectProps,
  ref: Ref<HTMLSelectElement>,
): SelectState => {
  const controlProps = useFieldControlProps(native);
  const resolved = slot.always(select, {
    elementType: 'select',
    defaultProps: {
      ...controlProps,
      ref,
      onChange:
        onChange &&
        ((event: ChangeEvent<HTMLSelectElement>) => onChange(event, { value: event.target.value })),
    },
  });
  const invalid = resolved['aria-invalid'];

  return {
    appearance,
    size,

    disabled: Boolean(resolved.disabled),
    invalid: Boolean(invalid) && invalid !== 'false',
    root: slot.always(root, { elementType: 'span', defaultProps: { className, style } }),
    select: resolved,
    icon: slot.optional(icon, {
      elementType: 'span',
      renderByDefault: true,
      defaultProps: { 'aria-hidden': true, children: chevron },
    }),
  };
};
