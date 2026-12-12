import { globalStyle, style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';
import { slideSelectorContainer } from '../../molecules/carousel-slide-selectors/carouselSlideSelectors.css.ts';

export const carouselContainer = style({
  display: 'grid',
  gridTemplateRows: '1fr auto',
  minHeight: 0,
  paddingBottom: '1.5rem',
  '@media': {
    [MOBILE_MEDIA_QUERY]: { paddingBottom: '1rem' },
    [WIDE_MEDIA_QUERY]: {
      selectors: {
        '&[data-layout="responsive-grid"]': {
          paddingBottom: 0,
        },
      },
    },
  },
});

export const viewport = style({
  display: 'flex',
  gap: '2rem',
  marginInline: '2rem',
  // Let the card shadow extend behind the selectors without adding layout space.
  marginBottom: '-4rem',

  overflowX: 'auto',
  overflowY: 'hidden',

  scrollSnapType: 'x mandatory',
  scrollBehavior: 'smooth',
  overscrollBehaviorX: 'contain',

  scrollbarWidth: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      marginInline: 0,
      marginBottom: '-2.75rem',
    },
    [WIDE_MEDIA_QUERY]: {
      selectors: {
        [`${carouselContainer}[data-layout="responsive-grid"] &`]: {
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))',
          gap: '1.5rem',
          margin: 0,
          overflow: 'visible',
        },
      },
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
    [WIDE_MEDIA_QUERY]: {
      selectors: {
        [`${carouselContainer}[data-layout="responsive-grid"] &`]: {
          padding: 0,
        },
      },
    },
  },
});

globalStyle(
  `${carouselContainer}[data-layout="responsive-grid"] ${slideSelectorContainer}`,
  { '@media': { [WIDE_MEDIA_QUERY]: { display: 'none' } } },
);
