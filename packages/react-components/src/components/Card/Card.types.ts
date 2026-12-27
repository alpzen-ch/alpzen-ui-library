import type { ComponentPropsWithoutRef } from 'react';
import type { ResolvedSlot, Slot } from '../../utilities/index.js';

export interface CardOwnProps {
  /** `sunken` groups content inside another card. @default 'filled' */
  appearance?: 'filled' | 'outline' | 'sunken' | 'subtle';
  /** Inner padding. @default 'medium' */
  size?: 'small' | 'medium' | 'large';
}

export type CardProps = CardOwnProps &
  (
    | ({
        as?: 'div' | 'section' | 'article' | 'li';
        href?: never;
      } & ComponentPropsWithoutRef<'div'>)
    | ({ as: 'a' } & ComponentPropsWithoutRef<'a'>)
  );

export interface CardState extends Required<CardOwnProps> {
  /** The whole card is a link. */
  interactive: boolean;
  root: ResolvedSlot<'div'>;
}

type HeadingElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface CardHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** Icon, avatar or image before the texts. */
  image?: Slot<'div'>;
  /** Title. Use `{ as: 'h2', children: … }` to make it a heading. */
  header?: Slot<'div', HeadingElement>;
  /** Second line below the title. */
  description?: Slot<'div'>;
  /** Buttons at the end of the header. */
  action?: Slot<'div'>;
}

export interface CardHeaderState {
  root: ResolvedSlot<'div'>;
  image: ResolvedSlot<'div'> | undefined;
  header: ResolvedSlot<'div'> | undefined;
  description: ResolvedSlot<'div'> | undefined;
  action: ResolvedSlot<'div'> | undefined;
}

export type CardFooterProps = ComponentPropsWithoutRef<'div'>;
