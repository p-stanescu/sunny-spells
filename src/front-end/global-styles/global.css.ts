import { globalStyle } from '@vanilla-extract/css';
import { vars } from '../theme/theme.css.ts';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body', {
  margin: 0,
  fontFamily: vars.font.body,
  fontSize: vars.fontSize.md,
  background: vars.color.page.background,
  color: vars.color.page.text,
});

globalStyle('button, input, textarea, select', {
  font: 'inherit',
});
