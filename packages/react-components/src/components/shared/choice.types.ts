import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

/** Props shared by `Checkbox`, `Radio` and `Switch`. */
export interface ChoiceOwnProps {
  /** Text next to the control. Without it, use a `Field` or `aria-label`. */
  label?: Slot<'label'>;
  /** @default 'after' */
  labelPosition?: 'before' | 'after';
  /** @default 'medium' */
  size?: 'medium' | 'large';
  /** Outer element. Receives `className` and `style`. */
  root?: Slot<'span'>;
  /** The native input. Receives the `ref` and all other props. */
  input?: Slot<'input'>;
  /** The visible box, circle or track. */
  indicator?: Slot<'span'>;
}

export type ChoiceNativeProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  keyof ChoiceOwnProps | 'type' | 'children' | 'onChange' | 'checked' | 'defaultChecked'
>;

export interface ChoiceState extends Required<Pick<ChoiceOwnProps, 'labelPosition' | 'size'>> {
  invalid: boolean;
  root: ResolvedSlot<'span'>;
  input: ResolvedSlot<'input'>;
  indicator: ResolvedSlot<'span'>;
  label: ResolvedSlot<'label'> | undefined;
}
