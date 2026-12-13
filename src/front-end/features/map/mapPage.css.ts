import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  SIDEBAR_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';

export const mapPage = style({
  position: 'fixed',
  inset: 0,
  display: 'grid',

  vars: {
    '--map-controls-bottom': '10rem',
    '--map-button-size': '2.75rem',
    '--map-icon-size': '2.75rem',
  },
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      vars: { '--map-button-size': '1.75rem', '--map-icon-size': '1.25rem' },
    },
    [SIDEBAR_MEDIA_QUERY]: {
      vars: { '--map-controls-bottom': 'env(safe-area-inset-bottom)' },
    },
  },
});
