import { style } from '@vanilla-extract/css';

import { pillRadius } from '../../../../global-styles/global.css.ts';
import {
  MOBILE_LANDSCAPE,
  TABLET_LANDSCAPE,
  TABLET_PORTRAIT,
} from '../../../../global-styles/mediaQueries.ts';

export const carouselContainer = style({
  display: 'grid',
  gridTemplateRows: '1fr auto',
  maxWidth: '60rem',
  marginInline: '1.5rem',
  '@media': {
    [TABLET_LANDSCAPE]: { maxWidth: 'none', marginInline: '3.5rem' },
  },
});

export const track = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: '100%',
  gap: '2rem',
  paddingBlock: '0.75rem 1rem',
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  scrollBehavior: 'smooth',
  overscrollBehaviorX: 'contain',
  scrollbarWidth: 'none',

  '@media': {
    [`${MOBILE_LANDSCAPE}, ${TABLET_PORTRAIT}`]: {
      marginInline: '2rem',
      paddingBlock: '1.5rem',
    },
    [TABLET_LANDSCAPE]: {
      gridAutoFlow: 'row',
      gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))',
      gap: '1.5rem',
      margin: 0,
      padding: 0,
      overflow: 'visible',
    },
  },
});

export const controls = style({
  display: 'flex',
  gap: '0.85rem',
  margin: '0 auto 1rem',
  padding: '0.6375rem 0.85rem',
  borderRadius: pillRadius,
  backgroundColor: '#DDE3DC',

  '@media': {
    [`${MOBILE_LANDSCAPE}, ${TABLET_PORTRAIT}`]: {
      gap: '1.7rem',
      marginBottom: '1.5rem',
    },
    [TABLET_LANDSCAPE]: { display: 'none' },
  },
});

export const dot = style({
  width: '0.85rem',
  aspectRatio: '1',
  border: 0,
  borderRadius: '50%',
  backgroundColor: '#A7B0AC',
  cursor: 'pointer',

  ':focus-visible': {
    outline: '0.1875rem solid #F6F8EF',
    outlineOffset: '0.1875rem',
  },
  '@media': {
    [`${MOBILE_LANDSCAPE}, ${TABLET_PORTRAIT}`]: { width: '1.275rem' },
  },
});

export const activeDot = style([dot, { backgroundColor: '#243C32' }]);
