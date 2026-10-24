import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../mediaQueries.ts';

export const introHeading = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(2rem, 8vw, 3.5rem)',
  lineHeight: 1.05,
});

export const pageHeading = style({
  // Structure
  margin: 0,

  // Skin
  color: '#243C32',
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(3rem, 7vw, 5rem)',
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: '-0.035em',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '2.25rem' },
  },
});
