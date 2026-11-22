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

export const locationIcon = style({
  // Structure
  width: 'clamp(7rem, 22vw, 12rem)',
  height: 'clamp(7rem, 22vw, 12rem)',

  // Skin
  opacity: 0.62,
});
