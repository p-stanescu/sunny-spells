import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const carouselCardSlide = style({
  display: 'grid',
  flex: '0 0 100%',

  minWidth: 0,
  padding: '1.5rem 0 5.5rem',

  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { padding: '0.75rem 0 3.75rem' },
  },
});
