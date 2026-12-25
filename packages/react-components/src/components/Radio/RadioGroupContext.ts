'use client';

import { createContext } from 'react';
import type { ChangeEvent } from 'react';

export interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  defaultValue: string | undefined;
  disabled: boolean;
  required: boolean;
  invalid: boolean;
  onChange: ((event: ChangeEvent<HTMLInputElement>, data: { value: string }) => void) | undefined;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | undefined>(undefined);
