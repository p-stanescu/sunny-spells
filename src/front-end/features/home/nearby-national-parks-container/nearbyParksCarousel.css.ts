import { style } from '@vanilla-extract/css';

import { pillRadius } from '../../../global-styles/global.css.ts';
import {
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const carousel = style({
  display: 'grid',
  gridTemplateRows: '1fr auto',
});

export const track = style({
  display: 'flex',
  gap: '2rem',
  marginInline: '2rem',
  paddingBlock: '1.5rem',
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  scrollBehavior: 'smooth',
  overscrollBehaviorX: 'contain',
  scrollbarWidth: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { marginInline: 0, paddingBlock: '0.75rem 1rem' },
    [WIDE_MEDIA_QUERY]: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))',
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
});

export const controls = style({
  display: 'flex',
  gap: '1.7rem',
  margin: '0 auto 1.5rem',
  padding: '0.6375rem 0.85rem',
  borderRadius: pillRadius,
  backgroundColor: '#DDE3DC',

  '@media': {
    [MOBILE_MEDIA_QUERY]: { gap: '0.85rem', marginBottom: '1rem' },
    [WIDE_MEDIA_QUERY]: { display: 'none' },
  },
});

export const dot = style({
  width: '1.275rem',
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
    [MOBILE_MEDIA_QUERY]: { width: '0.85rem' },
  },
});

export const activeDot = style([dot, { backgroundColor: '#243C32' }]);
