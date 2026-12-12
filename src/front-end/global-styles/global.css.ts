import { globalStyle, style } from '@vanilla-extract/css';

export const cornerRadius = '1.5rem';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body', {
  margin: 0,
  fontFamily: 'system-ui, sans-serif',
  fontSize: 'clamp(1rem, 0.8125rem + 0.75vmin, 1.25rem)',
  lineHeight: 1.45,
});

globalStyle('h1, h2, h3, p', {
  margin: 0,
});

export const pageHeading = style({
  fontSize: 'clamp(1.5rem, 1rem + 3.125vmin, 3rem)',
  lineHeight: 1.1,
});

export const cardTitle = style({
  fontSize: 'clamp(1.25rem, 1rem + 1vmin, 1.625rem)',
  lineHeight: 1.2,
});

export const labelText = style({
  fontSize: 'clamp(0.8125rem, 0.6875rem + 0.75vmin, 1.125rem)',
  fontWeight: 600,
  lineHeight: 1.25,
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
