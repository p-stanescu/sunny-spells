import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const slideSelectorContainer = style({
  // Structure
  position: 'absolute',
  bottom: '1.25rem',
  left: 0,
  right: 0,
  marginInline: 'auto',
  display: 'flex',
  gap: '1.7rem',

  width: 'fit-content',
  padding: '0.6375rem 0.85rem',
  pointerEvents: 'none',

  // Skin
  borderRadius: '999rem',
  backgroundColor: '#DDE3DC',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '0.85rem', bottom: '0.75rem' },
  },
});

export const slideSelector = style({
  // Structure
  width: '1.275rem',
  aspectRatio: '1',
  padding: 0,
  pointerEvents: 'auto',

  // Skin
  border: 0,
  borderRadius: '50%',

  backgroundColor: '#A7B0AC',
  cursor: 'pointer',

  selectors: {
    '&:focus-visible': {
      outline: '0.1875rem solid #F6F8EF',
      outlineOffset: '0.1875rem',
    },
    '&[aria-current="true"]': {
      backgroundColor: '#243C32',
    },
  },
  '@media': {
    [MOBILE_MEDIA_QUERY]: { width: '0.85rem' },
  },
});
