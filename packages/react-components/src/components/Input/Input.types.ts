import type { ChangeEvent, ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface InputOnChangeData {
  /** New text. */
  value: string;
}

export interface InputOwnProps {
  /** @default 'outline' */
  appearance?: 'outline' | 'filled';
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** Icon or text before the value. */
  contentBefore?: Slot<'span'>;
  /** Icon, text or button after the value. */
  contentAfter?: Slot<'span'>;
  /** Outer element. Receives `className` and `style`. */
  root?: Slot<'span'>;
  /** The native input. Receives the `ref` and all other props. */
  input?: Slot<'input'>;
  /** Kind of text. It decides the keyboard on phones. @default 'text' */
  type?: 'text' | 'email' | 'number' | 'password' | 'search' | 'tel' | 'url';
  /** Current text, if you keep the state yourself. */
  value?: string;
  /** Text at the start, if the input keeps its own state. */
  defaultValue?: string;
  /** Called on every change. The new text is in `data.value`. */
  onChange?: (event: ChangeEvent<HTMLInputElement>, data: InputOnChangeData) => void;
}

/** Needs a `Field`, `<label>` or `aria-label`. Set `aria-invalid` to show an error state. */
export type InputProps = InputOwnProps &
  Omit<ComponentPropsWithoutRef<'input'>, keyof InputOwnProps | 'children'>;

export interface InputState extends Required<Pick<InputOwnProps, 'appearance' | 'size'>> {
  disabled: boolean;
  invalid: boolean;
  root: ResolvedSlot<'span'>;
  input: ResolvedSlot<'input'>;
  contentBefore: ResolvedSlot<'span'> | undefined;
  contentAfter: ResolvedSlot<'span'> | undefined;
}
