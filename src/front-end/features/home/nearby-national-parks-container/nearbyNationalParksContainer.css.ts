import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  width: 'calc(100% - 3rem)',
  maxWidth: '59.8rem',
  minHeight: 'min-content',
  height: 'clamp(28rem, 70dvh, 56rem)',
  margin: '1.5rem auto 2rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      flex: '1 0 28rem',
      marginBlock: '0.5rem',
    },
  },
});
