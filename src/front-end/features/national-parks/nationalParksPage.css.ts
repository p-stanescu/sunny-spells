import { style } from '@vanilla-extract/css';

import { TABLET_PORTRAIT } from '../../global-styles/mediaQueries.ts';

export const nationalParkLayout = style({
  display: 'grid',
  alignContent: 'start',
  padding: 'clamp(1rem, 4vw, 2rem)',
});

export const nationalParkHeader = style({
  display: 'grid',
  gap: 'clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [TABLET_PORTRAIT]: { gridTemplateColumns: '1fr 1fr' },
  },
});

export const nationalParkList = style({
  display: 'grid',
  gap: 'clamp(1rem, 3vw, 1.5rem)',
  marginBottom: 0,
  padding: 0,
  listStyle: 'none',
  '@media': {
    [TABLET_PORTRAIT]: { gridTemplateColumns: '1fr 1fr' },
  },
});
