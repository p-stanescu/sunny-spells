import { style } from '@vanilla-extract/css';

export const subheading = style({
  margin: 0,
  fontSize: 'clamp(0.875rem, 3vw, 1.25rem)',
  lineHeight: 1.2,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
});
