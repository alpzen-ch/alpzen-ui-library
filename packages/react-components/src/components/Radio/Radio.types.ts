import type { ChangeEvent } from 'react';
import type { ChoiceNativeProps, ChoiceOwnProps, ChoiceState } from '../shared/choice.types.js';

export interface RadioOnChangeData {
  /** Value of the selected radio. */
  value: string;
}

export interface RadioOwnProps extends ChoiceOwnProps {
  /** Value that the `RadioGroup` reports when this option is selected. */
  value: string;
  /** Only without a `RadioGroup`. */
  checked?: boolean;
  /** Only without a `RadioGroup`. */
  defaultChecked?: boolean;
  /** Called when this radio is selected. Usually `onChange` of the `RadioGroup` is enough. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, data: RadioOnChangeData) => void;
}

export type RadioProps = RadioOwnProps & Omit<ChoiceNativeProps, keyof RadioOwnProps>;

export type RadioState = ChoiceState;
