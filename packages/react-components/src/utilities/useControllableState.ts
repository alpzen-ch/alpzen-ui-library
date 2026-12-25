'use client';

import { useCallback, useState } from 'react';

export interface ControllableStateOptions<Value> {
  /** Controlled value. When defined, the parent owns the state. */
  value: Value | undefined;
  /** Initial value of an uncontrolled component. */
  defaultValue: Value | (() => Value);
}

/**
 * State that is either controlled by the parent or kept internally. The setter only changes
 * the internal state: call `onChange(event, data)` in the event handler as well.
 */
export const useControllableState = <Value>({
  value,
  defaultValue,
}: ControllableStateOptions<Value>): [Value, (next: Value) => void] => {
  const [internal, setInternal] = useState<Value>(defaultValue);
  const setValue = useCallback((next: Value) => setInternal(() => next), []);
  return [value === undefined ? internal : value, setValue];
};
