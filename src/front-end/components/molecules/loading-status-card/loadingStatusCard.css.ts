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
});

export const message = style({
  // Structure
  display: 'grid',
  gap: 'clamp(1.5rem, 5vw, 2.5rem)',

  // Skin
  textWrap: 'balance',
});

export const heading = style({
  // Structure
  margin: 0,

  // Skin
  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
  lineHeight: 1.1,
});

export const description = style({
  // Structure
  margin: 0,

  // Skin
  color: '#6A706A',
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.4,
});
