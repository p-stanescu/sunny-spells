import { style } from '@vanilla-extract/css';

export const carousel = style({
  width: '100%',
  maxWidth: '59.8rem',
  minWidth: 0,
  height: 'clamp(36.3rem, 90.75vw, 54.45rem)',
  overflow: 'hidden',
  borderRadius: '1rem',
  backgroundColor: '#536071',
});

export const viewport = style({
  width: '100%',
  height: '100%',
  overflowX: 'scroll',
  overflowY: 'hidden',
  scrollSnapType: 'x mandatory',
  overscrollBehaviorX: 'contain',
  WebkitOverflowScrolling: 'touch',
});

export const track = style({
  display: 'flex',
  width: '100%',
  height: '100%',
});

export const slide = style({
  display: 'grid',
  flex: '0 0 100%',
  width: '100%',
  minWidth: '100%',
  height: '100%',
  placeItems: 'center',
  padding: '2rem',

  color: '#8D9AAF',
  fontSize: 'clamp(2rem, 8vw, 4rem)',
  lineHeight: 1.1,
  textAlign: 'center',

  scrollSnapAlign: 'start',
});
