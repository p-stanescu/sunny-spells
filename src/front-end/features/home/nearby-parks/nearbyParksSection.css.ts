import { style } from '@vanilla-extract/css';

export const carouselContainer = style({
  display: 'grid',
  placeItems: 'center',
  minWidth: 0,
  minHeight: 0,
  padding:
    '1.5rem clamp(1rem, 4vw, 2rem) clamp(1.5rem, 5vw, 3rem) clamp(1rem, 4vw, 2rem)',
});
