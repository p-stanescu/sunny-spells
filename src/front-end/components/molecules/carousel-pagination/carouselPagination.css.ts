import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const pagination = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '1.7rem',

  width: 'fit-content',
  padding: '0.6375rem 0.85rem',

  borderRadius: '9999px',
  backgroundColor: '#DDE3DC',

  pointerEvents: 'none',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '0.85rem' },
  },
});
