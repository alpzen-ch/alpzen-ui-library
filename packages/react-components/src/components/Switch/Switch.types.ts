import type { ChangeEvent } from 'react';
import type { ChoiceNativeProps, ChoiceOwnProps, ChoiceState } from '../shared/choice.types.js';

export interface SwitchOnChangeData {
  /** New state of the switch. */
  checked: boolean;
}

export interface SwitchOwnProps extends ChoiceOwnProps {
  /** Current state, if you keep it yourself. */
  checked?: boolean;
  /** State at the start, if the switch keeps its own state. */
  defaultChecked?: boolean;
  /** Called when the visitor turns the switch. The new state is in `data.checked`. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, data: SwitchOnChangeData) => void;
}

export type SwitchProps = SwitchOwnProps & Omit<ChoiceNativeProps, keyof SwitchOwnProps>;

export type SwitchState = ChoiceState;
