import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const heading = style({
  // Structure
  maxWidth: '18ch',
  margin: 0,

  // Skin
  fontSize: 'inherit',
  fontWeight: 'inherit',
  lineHeight: 1.05,
  textWrap: 'balance',
});

export const pointName = style({
  // Structure
  margin: 0,

  // Skin
  color: '#788176',
  fontSize: '2rem',
  fontWeight: 600,
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1.25rem', overflowWrap: 'anywhere' },
  },
});
