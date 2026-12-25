'use client';

import { createContext, useContext } from 'react';
import { alpzenLightTheme } from '../theme/index.js';
import type { Density, Theme } from '../theme/index.js';

export interface AlpzenContextValue {
  theme: Theme;
  /** Undefined when no provider sets it. */
  density?: Density | undefined;
  dir: 'ltr' | 'rtl';
}

export const AlpzenContext = createContext<AlpzenContextValue | undefined>(undefined);

const defaultValue: AlpzenContextValue = { theme: alpzenLightTheme, dir: 'ltr' };

/** Returns the theme and text direction of the closest `AlpzenProvider`. */
export const useAlpzen = (): AlpzenContextValue => useContext(AlpzenContext) ?? defaultValue;
