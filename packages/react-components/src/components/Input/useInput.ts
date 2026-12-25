'use client';

import type { ChangeEvent, Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { InputProps, InputState } from './Input.types.js';

const span = { elementType: 'span' } as const;

/** Behavior of the input, without styles. */
export const useInput = (
  {
    appearance = 'outline',
    size = 'medium',
    contentBefore,
    contentAfter,
    root,
    input,
    className,
    style,
    onChange,
    ...native
  }: InputProps,
  ref: Ref<HTMLInputElement>,
): InputState => {
  const resolvedInput = slot.always(input, {
    elementType: 'input',
    defaultProps: {
      type: 'text',
      ...native,
      ref,
      onChange:
        onChange &&
        ((event: ChangeEvent<HTMLInputElement>) => onChange(event, { value: event.target.value })),
    },
  });
  const invalid = resolvedInput['aria-invalid'];

  return {
    appearance,
    size,
    disabled: Boolean(resolvedInput.disabled),
    invalid: Boolean(invalid) && invalid !== 'false',
    root: slot.always(root, { ...span, defaultProps: { className, style } }),
    input: resolvedInput,
    contentBefore: slot.optional(contentBefore, span),
    contentAfter: slot.optional(contentAfter, span),
  };
};
