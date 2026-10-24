import { style } from '@vanilla-extract/css';

export const temperature = style({
  flexShrink: 0,

  margin: 0,

  fontSize: 'clamp(1.25rem, 4.5vw, 2.5rem)',
  fontWeight: 400,
  lineHeight: 1,
});
