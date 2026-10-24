import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const field = style({
  // Structure
  display: 'grid',
  gap: '0.5rem',
  width: '100%',

  // Skin
  fontFamily: 'system-ui, sans-serif',
});

export const label = style({
  // Structure
  position: 'absolute',
  width: '0.0625rem',
  height: '0.0625rem',
  margin: '-0.0625rem',
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',

  // Skin
  border: 0,
});

export const input = style({
  // Structure
  width: '100%',
  minHeight: '4.5rem',
  padding: '1rem 1.25rem',

  // Skin
  border: '0.0625rem solid #757E7147',
  borderRadius: '1.75rem',
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.125rem 0.25rem #243C320A, 0 0.65rem 1.5rem #243C3214',

  color: '#243C32',
  fontSize: 'clamp(1.625rem, 3.5vw, 2.25rem)',
  lineHeight: 1.3,

  selectors: {
    '&::placeholder': {
      color: '#68756F',
      opacity: 1,
    },
    '&:focus-visible': {
      borderColor: '#476756',
      outline: '0.1875rem solid #47675640',
      outlineOffset: '0.1875rem',
    },
    '&::-webkit-search-cancel-button': {
      // Structure
      transform: 'scale(2.8)',
      marginRight: '0.75rem',

      // Skin
      cursor: 'pointer',
    },
  },
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      // Structure
      minHeight: '3rem',
      padding: '0.75rem 1rem',

      // Skin
      fontSize: '1rem',
    },
  },
});
