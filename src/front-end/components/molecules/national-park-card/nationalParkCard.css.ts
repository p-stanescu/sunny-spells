import { style } from '@vanilla-extract/css';

import {
  cardTitle,
  cornerRadius,
  parkCard,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';

export const nationalParkCard = style([
  parkCard,
  {
    height: '100%',
    padding: 'clamp(0.625rem, 2vw, 1rem)',
    gap: '1rem',
    backgroundColor: '#FFFEFA',
  },
]);

export const nationalParkImage = style({
  width: '100%',
  aspectRatio: '3 / 2',
  maxHeight: '50vh',

  objectFit: 'cover',
  borderRadius: cornerRadius,
});

export const nationalParkContent = style({
  display: 'grid',
  gap: '0.75rem',
  color: secondaryTextColor,
  fontSize: smallTextSize,
});

export const nationalParkHeading = style([
  cardTitle,
  { color: '#243C32', fontWeight: 400 },
]);
