import { style } from '@vanilla-extract/css';

export const card = style({
  // Structure
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  gap: 'clamp(2rem, 7vw, 3.5rem)',

  maxWidth: '55.8rem',
  minHeight: 'clamp(32rem, 70dvh, 73.6rem)',
  padding: 'clamp(2rem, 8vw, 5rem)',

  // Skin
  color: '#29332C',
  textAlign: 'center',
  selectors: {
    '&[data-variant="error"]': {
      border: '0.1875rem dashed #243C3247',
      borderRadius: 'clamp(1.5rem, 5vw, 3rem)',
      backgroundColor: '#FCFCF8',
    },
  },
});

export const message = style({
  // Structure
  display: 'grid',
  gap: 'clamp(1.5rem, 5vw, 2.5rem)',

  // Skin
  textWrap: 'balance',
  selectors: {
    [`${card}[data-variant="error"] &`]: {
      justifyItems: 'center',
    },
  },
});

export const heading = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
  lineHeight: 1.1,
  selectors: {
    [`${card}[data-variant="error"] &`]: {
      fontWeight: 700,
    },
  },
});

export const description = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.4,
  color: '#6A706A',
  selectors: {
    [`${card}[data-variant="error"] &`]: {
      maxWidth: '27ch',
      color: '#5D625C',
    },
  },
});
