import type { ChangeEvent } from 'react';
import type { ChoiceNativeProps, ChoiceOwnProps, ChoiceState } from '../shared/choice.types.js';

export interface CheckboxOnChangeData {
  /** New state of the checkbox. */
  checked: boolean;
}

export interface CheckboxOwnProps extends ChoiceOwnProps {
  /** `mixed` stands for a group of which only a part is selected. */
  checked?: boolean | 'mixed';
  /** State at the start, if the checkbox keeps its own state. */
  defaultChecked?: boolean | 'mixed';
  /** Called when the visitor changes the checkbox. The new state is in `data.checked`. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, data: CheckboxOnChangeData) => void;
}

export type CheckboxProps = CheckboxOwnProps & Omit<ChoiceNativeProps, keyof CheckboxOwnProps>;

export type CheckboxState = ChoiceState;
