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

globalStyle('::view-transition-old(root), ::view-transition-new(root)', {
  animationDuration: '100ms',
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});

// Show the current navigation throughout the page cross-fade.
globalStyle('::view-transition-old(navigation)', { display: 'none' });
globalStyle('::view-transition-new(navigation)', { animation: 'none' });
