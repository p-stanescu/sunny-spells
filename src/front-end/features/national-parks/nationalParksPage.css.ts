import { style } from '@vanilla-extract/css';

export const nationalParkLayout = style({
  display: 'grid',
  alignContent: 'start',
  padding: 'clamp(1rem, 4vw, 2rem)',
});

export const nationalParkHeader = style({
  display: 'grid',
  gap: 'clamp(1rem, 3vw, 1.5rem)',
  '@media': {
    '(min-width: 48rem)': {
      gridTemplateColumns: '1fr 1fr',
    },
  },
});

export const nationalParkList = style({
  display: 'grid',
  gap: 'clamp(1rem, 3vw, 1.5rem)',
  marginBottom: 0,
  padding: 0,
  listStyle: 'none',
  '@media': {
    '(min-width: 48rem)': {
      gridTemplateColumns: '1fr 1fr',
    },
  },
});
