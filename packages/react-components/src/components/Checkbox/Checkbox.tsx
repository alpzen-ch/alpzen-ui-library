'use client';

import { forwardRef } from 'react';
import type { CheckboxProps } from './Checkbox.types.js';
import { renderCheckbox } from './renderCheckbox.js';
import { useCheckbox } from './useCheckbox.js';
import { useCheckboxStyles } from './useCheckboxStyles.js';

/** Turns an option on or off, or selects several from a list. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(props, ref) {
  return renderCheckbox(useCheckboxStyles(useCheckbox(props, ref)));
});
