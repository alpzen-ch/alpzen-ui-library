'use client';

import { forwardRef } from 'react';
import type { InputProps } from './Input.types.js';
import { renderInput } from './renderInput.js';
import { useInput } from './useInput.js';
import { useInputStyles } from './useInputStyles.js';

/** Single-line text field. Needs a `Field`, `<label>` or `aria-label`. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(props, ref) {
  return renderInput(useInputStyles(useInput(props, ref)));
});
