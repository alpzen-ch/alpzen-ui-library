'use client';

import type { ChangeEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import { useFieldControlProps } from '../Field/index.js';
import type { TextareaProps, TextareaState } from './Textarea.types.js';

/** Behavior of the textarea, without styles. */
export const useTextarea = (
  {
    appearance = 'outline',
    size = 'medium',
    resize = 'vertical',
    root,
    textarea,
    className,
    style,
    onChange,
    ...native
  }: TextareaProps,
  ref: Ref<HTMLTextAreaElement>,
): TextareaState => {
  const controlProps = useFieldControlProps(native);
  const resolved = slot.always(textarea, {
    elementType: 'textarea',
    defaultProps: {
      rows: 3,
      ...controlProps,
      ref,
      onChange:
        onChange &&
        ((event: ChangeEvent<HTMLTextAreaElement>) =>
          onChange(event, { value: event.target.value })),
    },
  });
  const invalid = resolved['aria-invalid'];

  return {
    appearance,
    size,
    resize,
    disabled: Boolean(resolved.disabled),
    invalid: Boolean(invalid) && invalid !== 'false',
    root: slot.always(root, { elementType: 'span', defaultProps: { className, style } }),
    textarea: resolved,
  };
};
