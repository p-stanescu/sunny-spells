import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const slideSelectors = style({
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
