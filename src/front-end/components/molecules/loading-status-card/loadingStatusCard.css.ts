import { style } from '@vanilla-extract/css';

import * as statusCard from '../status-card/statusCard.css.ts';

export { card, message, heading } from '../status-card/statusCard.css.ts';

export const description = style([
  statusCard.description,
  {
    // Skin
    color: '#6A706A',
  },
]);
