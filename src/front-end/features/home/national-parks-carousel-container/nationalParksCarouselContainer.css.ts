import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  width: 'calc(100% - 3rem)',
  margin: '1.5rem auto 2rem',
});

export const carousel = style([
  layout,
  {
    maxWidth: '59.8rem',
    height: 'clamp(54.2rem, 135vw, 79.1rem)',
    '@media': {
      [MOBILE_MEDIA_QUERY]: {
        flex: '1 0 28rem',
        marginBlock: '0.5rem',
      },
    },
  },
]);
