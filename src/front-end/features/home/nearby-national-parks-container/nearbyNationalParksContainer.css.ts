import { style } from '@vanilla-extract/css';

import {
  HOME_BANNER_MEDIA_QUERY,
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  width: 'calc(100% - 3rem)',
  maxWidth: '59.8rem',
  minHeight: 'clamp(25rem, 61dvh, 49rem)',
  margin: '1.5rem auto 0',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      flex: '1 0 auto',
      minHeight: 'min-content',
      marginTop: '0.5rem',
    },
    [HOME_BANNER_MEDIA_QUERY]: { gridArea: 'parks' },
    [WIDE_MEDIA_QUERY]: {
      width: '100%',
      maxWidth: 'none',
      minHeight: 0,
      margin: 0,
    },
  },
});
