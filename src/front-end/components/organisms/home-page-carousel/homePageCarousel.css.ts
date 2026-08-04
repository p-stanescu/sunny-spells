import { style } from '@vanilla-extract/css';

export const carousel = style({
  position: 'relative',

  width: '100%',
  maxWidth: '59.8rem',
  minWidth: 0,
  height: 'clamp(36.3rem, 90.75vw, 54.45rem)',

  overflow: 'visible',
  borderRadius: '1rem',
});

export const edgeShadow = style({
  position: 'absolute',
  top: '2rem',
  bottom: '5rem',
  zIndex: 2,

  width: '0.125rem',

  borderRadius: '9999px',
  backgroundColor: 'rgba(36, 60, 50, 0.18)',
  boxShadow: '0 0 1.5rem 0.75rem rgba(36, 60, 50, 0.35)',
  filter: 'blur(0.125rem)',

  pointerEvents: 'none',
});

export const leftEdgeShadow = style({
  left: '2rem',
});

export const rightEdgeShadow = style({
  right: '2rem',
});

export const viewport = style({
  width: 'calc(100% - 4rem)',
  height: '100%',
  marginInline: '2rem',

  overflowX: 'auto',
  overflowY: 'hidden',

  scrollSnapType: 'x mandatory',
  overscrollBehaviorX: 'contain',
  WebkitOverflowScrolling: 'touch',

  scrollbarWidth: 'none',

  selectors: {
    '&::-webkit-scrollbar': {
      display: 'none',
    },
  },
});

export const track = style({
  display: 'flex',
  gap: '2rem',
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
  padding: '2rem 0 5rem',

  color: '#8D9AAF',
  fontSize: 'clamp(2rem, 8vw, 4rem)',
  lineHeight: 1.1,
  textAlign: 'center',

  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
});

export const pagination = style({
  position: 'absolute',
  bottom: '1.25rem',
  left: '50%',
  zIndex: 1,

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '2rem',

  width: 'fit-content',
  padding: '0.75rem 1rem',

  borderRadius: '9999px',
  backgroundColor: '#DDE3DC',

  transform: 'translateX(-50%)',
  pointerEvents: 'none',
});

export const paginationDot = style({
  width: '1.5rem',
  height: '1.5rem',
  padding: 0,

  border: 0,
  borderRadius: '50%',

  backgroundColor: '#A7B0AC',
  cursor: 'pointer',
  pointerEvents: 'auto',

  selectors: {
    '&:focus-visible': {
      outline: '0.1875rem solid #F6F8EF',
      outlineOffset: '0.1875rem',
    },
  },
});

export const activePaginationDot = style({
  backgroundColor: '#243C32',
});
