import { style } from '@vanilla-extract/css';

export const container = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  placeItems: 'center',

  width: '100%',
  minWidth: 0,
  minHeight: 0,
  boxSizing: 'border-box',

  padding:
    '1.5rem clamp(1rem, 4vw, 2rem) clamp(1.5rem, 5vw, 3rem) clamp(1rem, 4vw, 2rem)',
});
