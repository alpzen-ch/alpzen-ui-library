'use client';

import { forwardRef } from 'react';
import type { BadgeProps } from './Badge.types.js';
import { renderBadge } from './renderBadge.js';
import { useBadge } from './useBadge.js';
import { useBadgeStyles } from './useBadgeStyles.js';

/** Short status or count, such as "Paid" or "+4.3%". */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(props, ref) {
  return renderBadge(useBadgeStyles(useBadge(props, ref)));
});
