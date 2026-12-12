import { style } from '@vanilla-extract/css';

import { labelText } from '../../../global-styles/global.css.ts';
import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const iconLabel = style([
  labelText,
  {
    textAlign: 'center',
    '@media': {
      [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
        display: 'none',
      },
    },
  },
]);
