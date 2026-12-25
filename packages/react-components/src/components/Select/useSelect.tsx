'use client';

import type { ChangeEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { useFieldControlProps } from '../Field/index.js';
import { Icon } from '../shared/Icon.js';
import type { SelectProps, SelectState } from './Select.types.js';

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
      defaultProps: { 'aria-hidden': true, children: <Icon name="chevronDown" /> },
    }),
  };
};
