import { globalStyle, style } from '@vanilla-extract/css';

// Design tokens
export const cornerRadius = '1.5rem';
export const pillRadius = '2.5rem';

// Reset
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body, h1, h2, h3, p', {
  margin: 0,
});

globalStyle('button, input, textarea, select', {
  font: 'inherit',
});

// Page defaults
globalStyle('body', {
  backgroundColor: '#F6F8EF',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 'clamp(1rem, 0.875rem + 0.5vw, 1.25rem)',
  lineHeight: 1.45,
});

// Shared typography
export const pageHeading = style({
  fontSize: 'clamp(1.5rem, 1.25rem + 2vw, 3rem)',
  lineHeight: 1.1,
});

export const cardTitle = style({
  fontSize: 'clamp(1.25rem, 1rem + 1vw, 1.5rem)',
  '@media': {
    '(min-width: 50rem)': { fontSize: 'clamp(1.5rem, 1rem + 1vmin, 1.625rem)' },
  },
  lineHeight: 1.2,
});

export const labelText = style({
  fontSize: 'clamp(0.8125rem, 0.6875rem + 0.75vw, 1.125rem)',
  fontWeight: 600,
  lineHeight: 1.25,
});

// View transitions
globalStyle('::view-transition-old(root), ::view-transition-new(root)', {
  animationDuration: '100ms',
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});

// Keep the previous navbar underneath until WebKit paints the new one.
globalStyle(
  '::view-transition-old(navigation), ::view-transition-new(navigation)',
  { animation: 'none' },
);
