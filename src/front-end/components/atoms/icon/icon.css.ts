import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const icon = style({
  // Structure
  display: 'grid',
  width: '4.8rem',
  height: '4.8rem',

  '@media': {
    [`${MOBILE_MEDIA_QUERY}, ${MOBILE_LANDSCAPE_MEDIA_QUERY}`]: {
      width: '2rem',
      height: '2rem',
    },
  },
});
