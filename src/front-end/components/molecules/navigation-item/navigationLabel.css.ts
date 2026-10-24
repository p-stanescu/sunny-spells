import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const navigationLabel = style({
  // Skin
  fontSize: '2.5rem',
  lineHeight: 1.1,
  textAlign: 'center',
  fontWeight: 600,

  '@media': {
    '(max-width: 600px)': { fontSize: '0.875rem', lineHeight: 1.25 },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      display: 'none',
    },
  },
});
