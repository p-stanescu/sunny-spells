import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const carouselContainer = style({
  display: 'grid',
  gridTemplateRows: '1fr auto',
});

export const carouselSlidesTrack = style({
  display: 'flex',
  gap: '2rem',

  // Offset the bottom padding so the card shadow fits without pushing the dots down.
  paddingBlock: '1.5rem 2.5rem',
  margin: '0 2rem -2.5rem',

  overflow: 'auto hidden',
  scrollSnapType: 'x mandatory',
  scrollBehavior: 'smooth',
  overscrollBehaviorX: 'contain',
  scrollbarWidth: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { marginInline: 0, paddingTop: '0.75rem' },
    [WIDE_MEDIA_QUERY]: {
      flexWrap: 'wrap',
      gap: '1.5rem',
      margin: 0,
      padding: 0,
      overflow: 'visible',
    },
  },
});

export const slide = style({
  display: 'grid',
  flex: '0 0 100%',
  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',

  '@media': {
    [WIDE_MEDIA_QUERY]: { flex: '1 1 15rem' },
  },
});
