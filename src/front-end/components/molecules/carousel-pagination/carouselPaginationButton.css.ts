import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const paginationDot = style({
  width: '1.275rem',
  height: '1.275rem',
  padding: 0,

  border: 0,
  borderRadius: '50%',

  backgroundColor: '#A7B0AC',
  cursor: 'pointer',
  pointerEvents: 'auto',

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
    [MOBILE_MEDIA_QUERY]: { width: '0.85rem', height: '0.85rem' },
  },
});
