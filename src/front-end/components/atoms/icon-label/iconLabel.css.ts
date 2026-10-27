import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const iconLabel = style({
  // Skin
  fontSize: 'clamp(1rem, 3.125vw, 2.5rem)',
  lineHeight: 1.1,
  textAlign: 'center',
  fontWeight: 600,

  '@media': {
    [MOBILE_MEDIA_QUERY]: { lineHeight: 1.25 },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      display: 'none',
    },
  },
});
