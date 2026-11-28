import { style } from '@vanilla-extract/css';

export const nationalParksCarousel = style({
  // Structure
  width: 'calc(100% - 3rem)',
  minWidth: 0,
  marginTop: '1.5rem',
  marginBottom: '2rem',
  marginLeft: 'auto',
  marginRight: 'auto',
});

export const statusCard = style([
  nationalParksCarousel,
  {
    maxWidth: '55.8rem',
    minHeight: 'clamp(32rem, 70dvh, 73.6rem)',
  },
]);
