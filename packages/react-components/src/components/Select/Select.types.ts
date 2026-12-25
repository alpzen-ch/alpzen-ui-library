import type { ChangeEvent, ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface SelectOnChangeData {
  value: string;
}

export interface SelectOwnProps {
  /** @default 'outline' */
  appearance?: 'outline' | 'filled';
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** Arrow after the value. */
  icon?: Slot<'span'>;
  /** Outer element. Receives `className` and `style`. */
  root?: Slot<'span'>;
  /** The native select. Receives the `ref` and all other props. */
  select?: Slot<'select'>;
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLSelectElement>, data: SelectOnChangeData) => void;
}

/** Needs a `Field`, `<label>` or `aria-label`. Set `aria-invalid` to show an error state. */
export type SelectProps = SelectOwnProps &
  Omit<ComponentPropsWithoutRef<'select'>, keyof SelectOwnProps | 'multiple'>;

export interface SelectState extends Required<Pick<SelectOwnProps, 'appearance' | 'size'>> {
  disabled: boolean;
  invalid: boolean;
  root: ResolvedSlot<'span'>;
  select: ResolvedSlot<'select'>;
  icon: ResolvedSlot<'span'> | undefined;
}
