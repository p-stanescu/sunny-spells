import { style } from '@vanilla-extract/css';

export const card = style({
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'center',
  gap: 'clamp(2.5rem, 8vw, 4rem)',

  width: 'calc(100% - clamp(1rem, 8vw, 4rem))',
  maxWidth: '55.8rem',
  minHeight: 'clamp(36rem, 70dvh, 73.6rem)',
  padding: 'clamp(2rem, 8vw, 5rem)',

  border: '0.1875rem dashed rgba(36, 60, 50, 0.28)',
  borderRadius: 'clamp(1.5rem, 5vw, 3rem)',
  backgroundColor: '#FCFCF8',
  color: '#29332C',

  textAlign: 'center',
});

export const icon = style({
  display: 'block',
  width: 'clamp(7rem, 22vw, 12rem)',
  height: 'clamp(7rem, 22vw, 12rem)',
  opacity: 0.62,
});

export const message = style({
  display: 'grid',
  justifyItems: 'center',
  gap: 'clamp(1.5rem, 5vw, 2.5rem)',
});

export const heading = style({
  margin: 0,
  fontSize: 'clamp(2rem, 6vw, 3.5rem)',
  fontWeight: 700,
  lineHeight: 1.1,
  textWrap: 'balance',
});

export const description = style({
  maxWidth: '27ch',
  margin: 0,
  color: '#5D625C',
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.4,
  textWrap: 'balance',
});
