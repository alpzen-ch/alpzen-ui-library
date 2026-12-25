import type { ChangeEvent } from 'react';
import type { ChoiceNativeProps, ChoiceOwnProps, ChoiceState } from '../shared/choice.types.js';

export interface CheckboxOnChangeData {
  checked: boolean;
}

export interface CheckboxOwnProps extends ChoiceOwnProps {
  /** `mixed` stands for a group of which only a part is selected. */
  checked?: boolean | 'mixed';
  defaultChecked?: boolean | 'mixed';
  onChange?: (event: ChangeEvent<HTMLInputElement>, data: CheckboxOnChangeData) => void;
}

export type CheckboxProps = CheckboxOwnProps & Omit<ChoiceNativeProps, keyof CheckboxOwnProps>;

export type CheckboxState = ChoiceState;
