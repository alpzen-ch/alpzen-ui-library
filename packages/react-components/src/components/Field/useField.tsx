'use client';

import { isValidElement, useId, useMemo } from 'react';
import type { Ref } from 'react';
import { slot } from '../../utilities/index.js';
import type { FieldContextValue, FieldProps, FieldState } from './Field.types.js';
import { ValidationIcon } from './validationIcons.js';

/** Behavior of the field, without styles. */
export const useField = (
  {
    children,
    label,
    hint,
    validationMessage,
    validationIcon,
    validationState = validationMessage ? 'error' : 'none',
    required = false,
    orientation = 'vertical',
    ...native
  }: FieldProps,
  ref: Ref<HTMLDivElement>,
): FieldState => {
  const id = useId();
  // The label has to point to the control, also when the control has its own id.
  const ownId = isValidElement<{ id?: string }>(children) ? children.props.id : undefined;
  const controlId = ownId ?? `${id}control`;

  const resolvedLabel = slot.optional(label, {
    elementType: 'label',
    defaultProps: { id: `${id}label`, htmlFor: controlId },
  });
  const resolvedHint = slot.optional(hint, {
    elementType: 'div',
    defaultProps: { id: `${id}hint` },
  });
  const resolvedMessage = slot.optional(validationMessage, {
    elementType: 'div',
    defaultProps: {
      id: `${id}message`,
      role: validationState === 'error' ? 'alert' : undefined,
    },
  });

  const labelId = resolvedLabel?.id;
  const describedBy =
    [resolvedMessage?.id, resolvedHint?.id].filter(Boolean).join(' ') || undefined;
  const invalid = validationState === 'error';
  const context = useMemo<FieldContextValue>(
    () => ({ controlId, labelId, describedBy, invalid, required }),
    [controlId, labelId, describedBy, invalid, required],
  );

  return {
    validationState,
    required,
    orientation,
    context,
    root: slot.always({ ...native, ref }, { elementType: 'div' }),
    label: resolvedLabel,
    hint: resolvedHint,
    validationMessage: resolvedMessage,
    validationIcon:
      resolvedMessage && validationState !== 'none'
        ? slot.optional(validationIcon, {
            elementType: 'span',
            renderByDefault: true,
            defaultProps: { children: <ValidationIcon state={validationState} /> },
          })
        : undefined,
    control:
      typeof children === 'function'
        ? children({
            id: controlId,
            required: required || undefined,
            'aria-labelledby': labelId,
            'aria-describedby': describedBy,
            'aria-invalid': invalid || undefined,
          })
        : children,
  };
};
