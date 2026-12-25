'use client';

import { createContext, useContext } from 'react';
import type { FieldContextValue, FieldControlProps } from './Field.types.js';

export const FieldContext = createContext<FieldContextValue | undefined>(undefined);

interface FieldControlOptions {
  /** Whether `<label for>` works, as for native controls. Groups need `aria-labelledby`. */
  labelable?: boolean;
}

/** Adds what the surrounding `Field` knows to the props of a control. Own props win. */
export const useFieldControlProps = <Props extends FieldControlProps>(
  props: Props,
  { labelable = true }: FieldControlOptions = {},
): Props => {
  const field = useContext(FieldContext);
  if (!field) {
    return props;
  }
  const result: Props = {
    ...props,
    id: props.id ?? field.controlId,
    'aria-describedby':
      [props['aria-describedby'], field.describedBy].filter(Boolean).join(' ') || undefined,
    'aria-invalid': props['aria-invalid'] ?? (field.invalid || undefined),
  };
  if (labelable) {
    result.required = props.required ?? (field.required || undefined);
  } else {
    result['aria-labelledby'] =
      props['aria-labelledby'] ?? ('aria-label' in props ? undefined : field.labelId);
    result['aria-required'] = props['aria-required'] ?? (field.required || undefined);
  }
  return result;
};
