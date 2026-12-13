import { globalStyle, style } from '@vanilla-extract/css';

// Design tokens
export const cornerRadius = '1.5rem';
export const pillRadius = '2.5rem';
export const secondaryTextColor = '#526158';
export const smallTextSize = 'clamp(1rem, 1.9vw, 1.125rem)';

// Reset
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle('body, h1, h2, h3, p', {
  margin: 0,
});

globalStyle('button, input', {
  font: 'inherit',
});

globalStyle('body', {
  backgroundColor: '#F6F8EF',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 'clamp(1.125rem, 2.1vw, 1.25rem)',
  lineHeight: 1.5,
  overflowWrap: 'anywhere',
});

// Shared typography
globalStyle('h1, h2, nav', {
  lineHeight: 1.2,
  textWrap: 'balance',
});

export const pageHeading = style({
  color: '#243C32',
  fontSize: 'clamp(1.75rem, 4.2vw, 3rem)',
});

export const cardTitle = style({
  fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)',
});

export const labelText = style({
  fontSize: smallTextSize,
  fontWeight: 600,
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
