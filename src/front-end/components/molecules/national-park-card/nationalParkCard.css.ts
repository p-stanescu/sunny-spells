import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const card = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'minmax(8.5rem, 46%) minmax(0, 1fr)',
  height: '100%',
  minHeight: '15rem',
  minWidth: 0,
  overflow: 'hidden',

  // Skin
  border: '0.0625rem solid #757E713D',
  borderRadius: '2rem',
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.125rem 0.3rem #243C320A, 0 0.75rem 2rem #243C3217',
  color: '#29332C',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      // Structure
      gridTemplateColumns: 'minmax(0, 1fr)',
      minHeight: 0,

      // Skin
      borderRadius: '1.5rem',
    },
  },
});

export const image = style({
  // Structure
  display: 'block',
  width: 'calc(100% - 1.25rem)',
  height: 'auto',
  aspectRatio: '4 / 3',
  margin: '0.625rem',
  objectFit: 'cover',

  // Skin
  borderRadius: '1.5rem',
  backgroundColor: '#B8C3B1',
});

export const content = style({
  // Structure
  display: 'grid',
  alignContent: 'start',
  gap: '1.25rem',
  padding: 'clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      gap: '0.75rem',
      padding: '0.5rem 1rem 1.25rem',
      minWidth: 0,
    },
  },
});

export const heading = style({
  // Structure
  margin: 0,

  // Skin
  color: '#243C32',
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(2rem, 4.5vw, 3rem)',
  fontWeight: 400,
  lineHeight: 1.1,
  textWrap: 'balance',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1.75rem', overflowWrap: 'anywhere' },
  },
});

export const description = style({
  // Structure
  margin: 0,

  // Skin
  color: '#526158',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 'clamp(1.25rem, 3vw, 2rem)',
  lineHeight: 1.45,
  '@media': {
    [MOBILE_MEDIA_QUERY]: { fontSize: '1rem' },
  },
});
