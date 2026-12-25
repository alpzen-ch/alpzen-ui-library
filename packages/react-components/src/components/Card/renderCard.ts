import type { ReactElement } from 'react';
import { renderSlot } from '../../utilities/index.js';
import type { CardHeaderState, CardState } from './Card.types.js';

/** Markup of the card. */
export const renderCard = ({ root }: CardState): ReactElement | null => renderSlot(root);

/** Markup of the card header. */
export const renderCardHeader = ({
  root,
  image,
  header,
  description,
  action,
}: CardHeaderState): ReactElement | null =>
  renderSlot(
    root,
    renderSlot(image),
    renderSlot(header),
    renderSlot(description),
    renderSlot(action),
  );
