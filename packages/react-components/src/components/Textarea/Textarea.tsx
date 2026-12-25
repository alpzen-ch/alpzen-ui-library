'use client';

import { forwardRef } from 'react';
import type { TextareaProps } from './Textarea.types.js';
import { renderTextarea } from './renderTextarea.js';
import { useTextarea } from './useTextarea.js';
import { useTextareaStyles } from './useTextareaStyles.js';

/** Multi-line text field. Needs a `Field`, `<label>` or `aria-label`. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(props, ref) {
    return renderTextarea(useTextareaStyles(useTextarea(props, ref)));
  },
);
