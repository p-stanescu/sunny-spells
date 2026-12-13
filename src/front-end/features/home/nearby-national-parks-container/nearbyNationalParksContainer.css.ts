import { style } from '@vanilla-extract/css';

import {
  HOME_BANNER_MEDIA_QUERY,
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  width: '100%',
  maxWidth: '62.8rem',
  minHeight: 'clamp(25rem, 61dvh, 49rem)',
  paddingInline: '1.5rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      flex: '1 0 auto',
      minHeight: 'min-content',
    },
    [HOME_BANNER_MEDIA_QUERY]: { gridArea: 'parks' },
    [WIDE_MEDIA_QUERY]: { maxWidth: 'none' },
  },
});
