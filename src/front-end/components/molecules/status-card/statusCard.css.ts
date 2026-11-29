import { style } from '@vanilla-extract/css';

export const card = style({
  // Structure
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  gap: 'clamp(2rem, 7vw, 3.5rem)',

  maxWidth: '56rem',
  minHeight: 'clamp(32rem, 70dvh, 73.6rem)',
  padding: 'clamp(2rem, 8vw, 5rem)',

  // Skin
  color: '#29332C',
  textAlign: 'center',
});

export const errorCard = style([
  card,
  {
    border: '0.1875rem dashed #243C3247',
    borderRadius: 'clamp(1.5rem, 5vw, 3rem)',
    backgroundColor: '#FCFCF8',
  },
]);

export const message = style({
  // Structure
  display: 'grid',
  gap: 'clamp(1.5rem, 5vw, 2.5rem)',

  // Skin
  textWrap: 'balance',
});

export const errorMessage = style([message, { justifyItems: 'center' }]);

export const heading = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
  fontWeight: 700,
  lineHeight: 1.1,
});

export const description = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.4,
  color: '#6A706A',
});

export const errorDescription = style([
  description,
  { maxWidth: '27ch', color: '#5D625C' },
]);
