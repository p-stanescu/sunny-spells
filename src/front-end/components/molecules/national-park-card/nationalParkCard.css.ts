import { style } from '@vanilla-extract/css';

import {
  cardTitle,
  cornerRadius,
  parkCard,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';

export const card = style([
  parkCard,
  {
    height: '100%',
    padding: 'clamp(0.625rem, 2vw, 1rem)',
    gap: '1rem',
    backgroundColor: '#FFFEFA',
  },
]);

export const image = style({
  width: '100%',
  aspectRatio: '3 / 2',
  objectFit: 'cover',
  borderRadius: cornerRadius,
});

export const content = style({
  display: 'grid',
  gap: '0.75rem',
  color: secondaryTextColor,
  fontSize: smallTextSize,
});

export const heading = style([
  cardTitle,
  { color: '#243C32', fontWeight: 400 },
]);
