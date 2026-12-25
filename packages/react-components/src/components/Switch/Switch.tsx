'use client';

import { forwardRef } from 'react';
import type { SwitchProps } from './Switch.types.js';
import { renderSwitch } from './renderSwitch.js';
import { useSwitch } from './useSwitch.js';
import { useSwitchStyles } from './useSwitchStyles.js';

/** Turns a setting on or off, with immediate effect. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(props, ref) {
  return renderSwitch(useSwitchStyles(useSwitch(props, ref)));
});
