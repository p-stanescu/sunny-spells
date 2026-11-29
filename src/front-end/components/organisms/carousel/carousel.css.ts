import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const carouselContainer = style({
  position: 'relative',
  display: 'grid',
  minHeight: 0,
});

export const viewport = style({
  display: 'flex',
  gap: '2rem',
  marginInline: '2rem',

  overflowX: 'auto',
  overflowY: 'hidden',

  scrollSnapType: 'x mandatory',
  scrollBehavior: 'smooth',
  overscrollBehaviorX: 'contain',

  scrollbarWidth: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      marginInline: 0,
    },
  },
});

export const slide = style({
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
