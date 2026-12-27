import type { ChangeEvent, ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface TextareaOnChangeData {
  /** New text. */
  value: string;
}

export interface TextareaOwnProps {
  /** @default 'outline' */
  appearance?: 'outline' | 'filled';
  /** @default 'medium' */
  size?: 'small' | 'medium' | 'large';
  /** Direction in which the user can change the size. @default 'vertical' */
  resize?: 'none' | 'horizontal' | 'vertical' | 'both';
  /** Outer element. Receives `className` and `style`. */
  root?: Slot<'span'>;
  /** The native textarea. Receives the `ref` and all other props. */
  textarea?: Slot<'textarea'>;
  /** Current text, if you keep the state yourself. */
  value?: string;
  /** Text at the start, if the textarea keeps its own state. */
  defaultValue?: string;
  /** Called on every change. The new text is in `data.value`. */
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData) => void;
}

/** Needs a `Field`, `<label>` or `aria-label`. Set `aria-invalid` to show an error state. */
export type TextareaProps = TextareaOwnProps &
  Omit<ComponentPropsWithoutRef<'textarea'>, keyof TextareaOwnProps | 'children'>;

export interface TextareaState extends Required<
  Pick<TextareaOwnProps, 'appearance' | 'size' | 'resize'>
> {
  disabled: boolean;
  invalid: boolean;
  root: ResolvedSlot<'span'>;
  textarea: ResolvedSlot<'textarea'>;
}
