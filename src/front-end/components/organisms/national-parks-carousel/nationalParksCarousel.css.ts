import { style } from '@vanilla-extract/css';

import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';
import { pagination as paginationAppearance } from '../../molecules/carousel-pagination/carouselPagination.css.ts';

export const carouselContainer = style({
  // Structure
  position: 'relative',
  maxWidth: '59.8rem',
  height: 'clamp(54.2rem, 135vw, 79.1rem)',
  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      flex: '1 0 28rem',
      height: 'auto',
      marginBlock: '0.5rem',
    },
  },
});

export const cardEdgeShadow = style({
  // Structure
  position: 'absolute',
  top: '1.5rem',
  right: '2rem',
  bottom: '5.5rem',
  left: '2rem',
  pointerEvents: 'none',

  // Skin
  borderRadius: '2rem',
  boxShadow:
    '-1.25rem 0 1.75rem -1rem #243C3233, 1.25rem 0 1.75rem -1rem #243C3233',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      top: '0.75rem',
      bottom: '3.75rem',
      left: 0,
      right: 0,
      borderRadius: '1.5rem',
    },
  },
});

export const viewport = style({
  position: 'absolute',
  inset: 0,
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

export const pagination = style([
  paginationAppearance,
  {
    position: 'absolute',
    bottom: '1.25rem',
    left: '50%',
    transform: 'translateX(-50%)',
    '@media': {
      [MOBILE_MEDIA_QUERY]: { bottom: '0.75rem' },
    },
  },
]);
