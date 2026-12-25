'use client';

import type { Ref } from 'react';
import { useFieldControlProps } from '../Field/index.js';
import { useChoice } from '../shared/useChoice.js';
import type { SwitchProps, SwitchState } from './Switch.types.js';

/** Behavior of the switch, without styles. */
export const useSwitch = (
  { checked, defaultChecked, onChange, ...props }: SwitchProps,
  ref: Ref<HTMLInputElement>,
): SwitchState =>
  useChoice(useFieldControlProps(props), {
    type: 'checkbox',
    role: 'switch',
    ref,
    checked,
    defaultChecked,
    onChange: (event) => onChange?.(event, { checked: event.target.checked }),
  });
