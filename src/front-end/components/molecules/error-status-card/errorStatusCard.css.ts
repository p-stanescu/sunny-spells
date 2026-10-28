import { style } from '@vanilla-extract/css';

import * as statusCard from '../status-card/statusCard.css.ts';

export const card = style([
  statusCard.card,
  {
    // Skin
    border: '0.1875rem dashed #243C3247',
    borderRadius: 'clamp(1.5rem, 5vw, 3rem)',
    backgroundColor: '#FCFCF8',
  },
]);

export const message = style([
  statusCard.message,
  {
    // Structure
    justifyItems: 'center',
  },
]);

export const heading = style([
  statusCard.heading,
  {
    // Skin
    fontWeight: 700,
  },
]);

export const description = style([
  statusCard.description,
  {
    // Structure
    maxWidth: '27ch',

    // Skin
    color: '#5D625C',
  },
]);
