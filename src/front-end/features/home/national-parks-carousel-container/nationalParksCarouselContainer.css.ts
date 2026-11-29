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
        '::after': { inset: '0.75rem 0 3.75rem', borderRadius: '1.5rem' },
      },
    },
    /*
    Keep this shadow fixed around the visible card area while the cards scroll.
    It belongs to the carousel container so the scrolling viewport does not
    clip the shadow at its edges.
    */
    '::after': {
      content: '""',
      position: 'absolute',
      inset: '1.5rem 2rem 5.5rem',
      pointerEvents: 'none',
      borderRadius: '2rem',
      boxShadow:
        '-1.25rem 0 1.75rem -1rem #243C3233, 1.25rem 0 1.75rem -1rem #243C3233',
    },
  },
]);
