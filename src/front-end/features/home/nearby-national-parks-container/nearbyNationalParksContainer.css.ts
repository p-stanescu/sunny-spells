import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';
import { homeGutter } from '../homePage.css.ts';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  maxWidth: '62.8rem',
  minHeight: 'clamp(25rem, 61dvh, 49rem)',
  paddingInline: '1.5rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { minHeight: 'min-content' },
    [WIDE_MEDIA_QUERY]: { marginInline: homeGutter, maxWidth: 'none' },
  },
});
