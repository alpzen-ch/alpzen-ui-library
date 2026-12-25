'use client';

import { createContext } from 'react';
import type { TableSize } from './Table.types.js';

export const TableSizeContext = createContext<TableSize>('medium');
