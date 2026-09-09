import { globalStyle } from '@vanilla-extract/css';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body', {
  fontFamily: 'system-ui, sans-serif',
  margin: 0,
});

globalStyle('button, input, textarea, select', {
  font: 'inherit',
});
