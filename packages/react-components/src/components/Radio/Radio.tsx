'use client';

import { forwardRef } from 'react';
import type { RadioProps } from './Radio.types.js';
import { renderRadio } from './renderRadio.js';
import { useRadio } from './useRadio.js';
import { useRadioStyles } from './useRadioStyles.js';

/** One option of a `RadioGroup`. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(props, ref) {
  return renderRadio(useRadioStyles(useRadio(props, ref)));
});
