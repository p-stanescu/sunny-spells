import { style } from '@vanilla-extract/css';
import { pageContentContainer } from '../../compositions/page-content-container/pageContentContainer.css.ts';

export const carousel = style([
  pageContentContainer,
  {
    position: 'relative',
    '@media': {
      '(max-width: 600px)': {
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
  },
]);

export const cardEdgeShadow = style({
  '@media': {
    '(max-width: 600px)': {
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
    '(max-width: 600px)': {
      position: 'absolute',
      inset: 0,
      width: '100%',
      marginInline: 0,
    },
  },
});

export const slidesContainer = style({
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
  padding: '1.5rem 0 5.5rem',

  color: '#8D9AAF',
  fontSize: 'clamp(2rem, 8vw, 4rem)',
  lineHeight: 1.1,
  textAlign: 'center',

  scrollSnapAlign: 'start',
  scrollSnapStop: 'always',
  '@media': {
    '(max-width: 600px)': { padding: '0.75rem 0 3.75rem' },
  },
});

export const pagination = style({
  position: 'absolute',
  bottom: '1.25rem',
  left: '50%',
  zIndex: 1,

  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '1.7rem',

  width: 'fit-content',
  padding: '0.6375rem 0.85rem',

  borderRadius: '9999px',
  backgroundColor: '#DDE3DC',

  transform: 'translateX(-50%)',
  pointerEvents: 'none',
  '@media': {
    '(max-width: 600px)': { gap: '0.85rem', bottom: '0.75rem' },
  },
});

export const paginationDot = style({
  width: '1.275rem',
  height: '1.275rem',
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
    '&[aria-current="true"]': {
      backgroundColor: '#243C32',
    },
  },
  '@media': {
    '(max-width: 600px)': { width: '0.85rem', height: '0.85rem' },
  },
});
