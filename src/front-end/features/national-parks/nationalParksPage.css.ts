import { style } from '@vanilla-extract/css';

export const page = style({
  width: '100%',
  height: 'calc(100dvh - 9rem)',
  minHeight: '24rem',
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  scrollbarGutter: 'stable',
  WebkitOverflowScrolling: 'touch',
  '@media': {
    '(max-width: 600px)': {
      height: 'calc(100dvh - 5rem - env(safe-area-inset-bottom))',
    },
  },
});

export const pageContent = style({
  display: 'grid',
  gap: '1.5rem',

  width: 'min(calc(100% - 2rem), 64rem)',
  marginInline: 'auto',
  padding: 'clamp(2rem, 6vw, 4rem) 0 3rem',
});

export const heading = style({
  margin: 0,
  color: '#243C32',
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: 'clamp(3rem, 7vw, 5rem)',
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: '-0.035em',
  '@media': {
    '(max-width: 600px)': { fontSize: '2.25rem' },
  },
});
