import { globalStyle, style } from '@vanilla-extract/css';

// Design tokens
export const cornerRadius = '1.5rem';
export const pillRadius = '2.5rem';
export const primaryTextColor = '#243C32';
export const secondaryTextColor = '#526158';
export const accentColor = '#315D4F';
export const smallTextSize = 'clamp(1rem, 1.9vw, 1.125rem)';

// Element defaults
globalStyle('*', {
  boxSizing: 'border-box',
});

globalStyle('body', {
  margin: 0,
  backgroundColor: '#F6F8EF',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 'clamp(1.125rem, 2.1vw, 1.25rem)',
  // On iPhone, WebKit can enlarge gallery text in landscape and keep it
  // enlarged after returning to portrait, leaving the cards oversized.
  // 100% keeps text at the font sizes set by our responsive CSS.
  WebkitTextSizeAdjust: '100%',
  lineHeight: 1.5,
  overflowWrap: 'anywhere',
});

globalStyle('h1, h2', {
  margin: 0,
  lineHeight: 1.2,
  textWrap: 'balance',
});

globalStyle('h3, p', {
  margin: 0,
});

globalStyle('nav', {
  lineHeight: 1.2,
});

globalStyle('button, input', {
  font: 'inherit',
});

// Shared typography
export const pageHeading = style({
  color: primaryTextColor,
  fontSize: 'clamp(1.75rem, 4.2vw, 3rem)',
});

export const cardTitle = style({
  fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)',
});

export const labelText = style({
  fontSize: smallTextSize,
  fontWeight: 600,
});

// Shared park cards
export const parkCard = style({
  // Structure
  display: 'grid',
  gap: '1rem',
  padding: '0.75rem',

  // Skin
  borderRadius: cornerRadius,
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0 1.5rem #243C3214',
});

export const parkCardImage = style({
  // Structure
  width: '100%',
  aspectRatio: '3 / 2',
  objectFit: 'cover',

  // Skin
  borderRadius: cornerRadius,
});

// Navbar links trigger a page transition. Keep the crossfade to 100ms
// and skip it when the user prefers reduced motion.
globalStyle('::view-transition-old(root), ::view-transition-new(root)', {
  animationDuration: '100ms',
  '@media': {
    '(prefers-reduced-motion: reduce)': { animation: 'none' },
  },
});

// Keeps the previous navbar underneath until WebKit paints the new one.
globalStyle(
  '::view-transition-old(navigation), ::view-transition-new(navigation)',
  { animation: 'none' },
);
