import type { ChangeEvent } from 'react';
import type { ChoiceNativeProps, ChoiceOwnProps, ChoiceState } from '../shared/choice.types.js';

export interface SwitchOnChangeData {
  checked: boolean;
}

export interface SwitchOwnProps extends ChoiceOwnProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>, data: SwitchOnChangeData) => void;
}

export type SwitchProps = SwitchOwnProps & Omit<ChoiceNativeProps, keyof SwitchOwnProps>;

export type SwitchState = ChoiceState;
