import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const iconLabel = style({
  // Skin
  fontSize: 'clamp(0.8125rem, 3.6cqi, 1.5rem)',
  lineHeight: 1.25,
  textAlign: 'center',
  fontWeight: 600,

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      display: 'none',
    },
  },
});
