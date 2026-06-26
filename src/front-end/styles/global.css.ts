import { globalStyle } from '@vanilla-extract/css';
import { vars } from '../theme/theme.css.ts';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body', {
  margin: 0,
  fontFamily: vars.font.body,
  fontSize: vars.fontSize.md,
  background: vars.colour.background,
  color: vars.colour.text,
});

globalStyle('button, input, textarea, select', {
  font: 'inherit',
});
