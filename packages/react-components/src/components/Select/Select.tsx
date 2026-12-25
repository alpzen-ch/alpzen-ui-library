'use client';

import { forwardRef } from 'react';
import type { SelectProps } from './Select.types.js';
import { renderSelect } from './renderSelect.js';
import { useSelect } from './useSelect.js';
import { useSelectStyles } from './useSelectStyles.js';

/** Native choice of one `<option>`. Needs a `Field`, `<label>` or `aria-label`. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(props, ref) {
  return renderSelect(useSelectStyles(useSelect(props, ref)));
});
