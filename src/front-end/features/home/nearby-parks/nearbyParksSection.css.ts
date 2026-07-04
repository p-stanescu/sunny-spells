import { globalStyle, style } from '@vanilla-extract/css';

export const section = style({
  display: 'grid',
  gridTemplateRows: 'auto minmax(0, 1fr)',
  gap: '1.5rem',
  minWidth: 0,
  minHeight: 0,
  padding: 'clamp(1.5rem, 5vw, 3rem) clamp(1rem, 4vw, 2rem)',
});

export const introContainer = style({
  minWidth: 0,
});

export const intro = style({
  display: 'grid',
});

export const heading = style({
  margin: 0,
  fontSize: 'clamp(2rem, 8vw, 3.5rem)',
  lineHeight: 1.05,
});

export const content = style({
  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  lineHeight: 1.45,
});

globalStyle(`${content} > *`, {
  margin: 0,
});

export const overlay = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  marginTop: '0.75rem',
});

export const carouselContainer = style({
  display: 'grid',
  placeItems: 'center',
  minWidth: 0,
  minHeight: 0,
});
