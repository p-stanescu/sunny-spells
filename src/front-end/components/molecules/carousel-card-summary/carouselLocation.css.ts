import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const heading = style({
  maxWidth: '18ch',
  margin: 0,

  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  fontWeight: 400,
  lineHeight: 1.05,
  textWrap: 'balance',
});

export const pointName = style({
  margin: 0,

  color: '#788176',
  fontSize: '2rem',
  fontWeight: 600,
  lineHeight: 1.2,
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1.25rem', overflowWrap: 'anywhere' },
  },
});
