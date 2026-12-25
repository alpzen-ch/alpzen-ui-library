'use client';

import { useContext } from 'react';
import type { Ref } from 'react';
import { useFieldControlProps } from '../Field/index.js';
import { useChoice } from '../shared/useChoice.js';
import type { RadioProps, RadioState } from './Radio.types.js';
import { RadioGroupContext } from './RadioGroupContext.js';

/** Behavior of the radio, without styles. */
export const useRadio = (
  { value, checked, defaultChecked, onChange, ...props }: RadioProps,
  ref: Ref<HTMLInputElement>,
): RadioState => {
  const group = useContext(RadioGroupContext);
  const controlled = group?.value !== undefined;

  const state = useChoice(useFieldControlProps(props), {
    type: 'radio',
    ref,
    value,
    name: group?.name ?? props.name,
    disabled: props.disabled ?? group?.disabled,
    required: props.required ?? group?.required,
    // Without a controlled value, the browser keeps the selection of the group.
    checked: controlled ? group.value === value : checked,
    defaultChecked:
      !controlled && group?.defaultValue !== undefined
        ? group.defaultValue === value
        : defaultChecked,
    onChange: (event) => {
      onChange?.(event, { value });
      group?.onChange?.(event, { value });
    },
  });
  return { ...state, invalid: state.invalid || Boolean(group?.invalid) };
};
