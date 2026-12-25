'use client';

import { useId } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { slot } from '../../utilities/index.js';
import type { ChoiceNativeProps, ChoiceOwnProps, ChoiceState } from './choice.types.js';

/** Resolves the slots of a checkbox, radio or switch. `inputProps` are set by the component. */
export const useChoice = (
  {
    label,
    labelPosition = 'after',
    size = 'medium',
    root,
    input,
    indicator,
    className,
    style,
    ...native
  }: ChoiceOwnProps & ChoiceNativeProps,
  inputProps: ComponentPropsWithRef<'input'>,
  indicatorContent?: ReactNode,
): ChoiceState => {
  const generatedId = useId();
  const resolvedInput = slot.always(input, {
    elementType: 'input',
    defaultProps: { ...native, id: native.id ?? generatedId, ...inputProps },
  });
  const invalid = resolvedInput['aria-invalid'];

  return {
    labelPosition,
    size,
    invalid: Boolean(invalid) && invalid !== 'false',
    root: slot.always(root, { elementType: 'span', defaultProps: { className, style } }),
    input: resolvedInput,
    indicator: slot.always(indicator, {
      elementType: 'span',
      defaultProps: { 'aria-hidden': true, children: indicatorContent },
    }),
    label: slot.optional(label, {
      elementType: 'label',
      defaultProps: { htmlFor: resolvedInput.id },
    }),
  };
};
