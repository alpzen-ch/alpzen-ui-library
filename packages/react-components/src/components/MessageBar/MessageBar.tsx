'use client';

import { forwardRef } from 'react';
import type { MessageBarProps } from './MessageBar.types.js';
import { renderMessageBar } from './renderMessageBar.js';
import { useMessageBar } from './useMessageBar.js';
import { useMessageBarStyles } from './useMessageBarStyles.js';

/** Message about a page or a part of it, which stays there. For a short feedback, use a toast. */
export const MessageBar = forwardRef<HTMLDivElement, MessageBarProps>(
  function MessageBar(props, ref) {
    return renderMessageBar(useMessageBarStyles(useMessageBar(props, ref)));
  },
);
