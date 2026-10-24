import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const slide = style({
  display: 'grid',
  flex: '0 0 100%',

  width: '100%',
  minWidth: '100%',
  height: '100%',

  placeItems: 'center',
  padding: '1.5rem 0 5.5rem',

  color: '#8D9AAF',
  fontSize: 'clamp(2rem, 8vw, 4rem)',
  lineHeight: 1.1,
  textAlign: 'center',

  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { padding: '0.75rem 0 3.75rem' },
  },
});
