import { style } from '@vanilla-extract/css';

import { pillRadius } from '../../../global-styles/global.css.ts';
import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const slideSelectorContainer = style({
  // Structure
  // Keep the controls above the carousel's overlapping shadow area.
  zIndex: 1,
  marginInline: 'auto',
  display: 'flex',
  gap: '1.7rem',

  width: 'fit-content',
  padding: '0.6375rem 0.85rem',
  pointerEvents: 'none',

  // Skin
  borderRadius: pillRadius,
  backgroundColor: '#DDE3DC',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '0.85rem' },
  },
});

export const slideSelector = style({
  // Structure
  width: '1.275rem',
  aspectRatio: '1',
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
