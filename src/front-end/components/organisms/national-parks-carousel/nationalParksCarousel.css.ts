import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';
import { pagination as paginationAppearance } from '../../molecules/carousel-pagination/carouselPagination.css.ts';

export const carousel = style({
  position: 'relative',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      flex: '1 0 28rem',
      height: 'auto',
      minHeight: '28rem',
      marginBlock: '0.5rem',
    },
  },

  maxWidth: '59.8rem',
  minWidth: 0,
  height: 'clamp(54.2rem, calc(137.66vw - 2.18rem), 79.1rem)',

  overflow: 'visible',
  borderRadius: '1rem',
});

export const cardEdgeShadow = style({
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      top: '0.75rem',
      bottom: '3.75rem',
      left: 0,
      right: 0,
      borderRadius: '1.5rem',
    },
  },
  position: 'absolute',
  top: '1.5rem',
  right: '2rem',
  bottom: '5.5rem',
  left: '2rem',
  zIndex: 2,

  borderRadius: '2rem',
  boxShadow:
    '-1.25rem 0 1.75rem -1rem #243C3233, 1.25rem 0 1.75rem -1rem #243C3233',

  pointerEvents: 'none',
});

export const viewport = style({
  display: 'flex',
  gap: '2rem',
  width: 'calc(100% - 4rem)',
  height: '100%',
  marginInline: '2rem',

  overflowX: 'auto',
  overflowY: 'hidden',

  scrollSnapType: 'x mandatory',
  scrollBehavior: 'smooth',
  overscrollBehaviorX: 'contain',
  WebkitOverflowScrolling: 'touch',

  scrollbarWidth: 'none',

  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      marginInline: 0,
    },
  },
});

export const pagination = style([
  paginationAppearance,
  {
    position: 'absolute',
    bottom: '1.25rem',
    left: '50%',
    zIndex: 1,
    transform: 'translateX(-50%)',
    '@media': {
      [MOBILE_MEDIA_QUERY]: { bottom: '0.75rem' },
    },
  },
]);
