import { style } from '@vanilla-extract/css';

export const indicator = style({
  display: 'grid',
  placeItems: 'center',
  width: 'clamp(5rem, 18vw, 8rem)',
  height: 'clamp(5rem, 18vw, 8rem)',
  border: 'clamp(0.25rem, 0.8vw, 0.45rem) solid rgba(36, 60, 50, 0.28)',
  borderRadius: '50%',
  color: '#315D4F',
  fontSize: 'clamp(3rem, 10vw, 5rem)',
  fontWeight: 700,
  lineHeight: 1,
});
