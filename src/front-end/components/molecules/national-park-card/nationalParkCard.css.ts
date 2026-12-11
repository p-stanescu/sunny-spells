import { globalStyle, style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const card = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'minmax(8.5rem, 46%) minmax(0, 1fr)',
  overflow: 'hidden',

  // Skin
  border: '0.0625rem solid #757E713D',
  borderRadius: 'clamp(1.5rem, 3vw, 2rem)',
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.125rem 0.3rem #243C320A, 0 0.75rem 2rem #243C3217',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      // Structure
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
});

export const image = style({
  // Structure
  width: 'calc(100% - 1.25rem)',
  aspectRatio: '4 / 3',
  alignSelf: 'stretch',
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
  gap: 'clamp(0.75rem, 0.5rem + 1vw, 1.25rem)',
  padding: 'clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      // Structure
      padding: '0.5rem 1rem 1.25rem',
    },
  },
});

// Let the content grid's gap own spacing between its children.
globalStyle(`${content} > *`, {
  // Structure
  margin: 0,
});

export const heading = style({
  // Skin
  color: '#243C32',
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(1.75rem, 0.75rem + 3vw, 3rem)',
  fontWeight: 400,
  lineHeight: 1.1,
  textWrap: 'balance',
  overflowWrap: 'anywhere',
});

export const description = style({
  // Skin
  color: '#526158',
  fontSize: 'clamp(1rem, 0.5rem + 2vw, 2rem)',
  lineHeight: 1.45,
});
