import { style } from '@vanilla-extract/css';

import {
  parkCard,
  parkCardImage,
  secondaryTextColor,
  smallTextSize,
} from '../../../global-styles/global.css.ts';

export const nationalParkCard = style([parkCard, { height: '100%' }]);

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
