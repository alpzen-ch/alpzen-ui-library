'use client';

import { forwardRef } from 'react';
import type { ButtonElement, ButtonProps } from './Button.types.js';
import { renderButton } from './renderButton.js';
import { useButton } from './useButton.js';
import { useButtonStyles } from './useButtonStyles.js';

/** Triggers an action. With `as="a"` it navigates and looks like a button. */
export const Button = forwardRef<ButtonElement, ButtonProps>(function Button(props, ref) {
  return renderButton(useButtonStyles(useButton(props, ref)));
});
