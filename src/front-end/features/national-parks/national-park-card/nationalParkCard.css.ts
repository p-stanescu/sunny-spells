import { style } from '@vanilla-extract/css';

import {
  parkCard,
  parkCardImage,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';

export const nationalParkCard = style([
  parkCard,
  {
    height: '100%',
    padding: 'clamp(0.625rem, 2vw, 1rem)',
    backgroundColor: '#FFFEFA',
  },
]);

export const nationalParkImage = style([
  parkCardImage,
  {
    aspectRatio: '3 / 2',
    maxHeight: '50vh',
  },
]);

export const nationalParkContent = style({
  display: 'grid',
  gap: '1rem',
  color: secondaryTextColor,
  fontSize: smallTextSize,
});
