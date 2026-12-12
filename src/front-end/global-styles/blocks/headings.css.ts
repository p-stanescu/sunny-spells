import { style } from '@vanilla-extract/css';
import { WIDE_MEDIA_QUERY } from '../mediaQueries.ts';

export const homeHeading = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(1.5rem, 8vw, 3.5rem)',
  lineHeight: 1.05,
  '@media': {
    [WIDE_MEDIA_QUERY]: { fontSize: 'clamp(2rem, 4vw, 3.5rem)' },
  },
});

export const nationalParksHeading = style({
  // Structure
  margin: 0,

  // Skin
  color: '#243C32',
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(2.25rem, 0.75rem + 6vw, 5rem)',
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: '-0.035em',
  '@media': {
    [WIDE_MEDIA_QUERY]: { fontSize: 'clamp(3rem, 5vw, 4.5rem)' },
  },
});
