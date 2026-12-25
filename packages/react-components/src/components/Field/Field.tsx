'use client';

import { forwardRef } from 'react';
import type { FieldProps } from './Field.types.js';
import { renderField } from './renderField.js';
import { useField } from './useField.js';
import { useFieldStyles } from './useFieldStyles.js';

/** Adds a label, help and validation to one control and connects them for screen readers. */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(props, ref) {
  return renderField(useFieldStyles(useField(props, ref)));
});
