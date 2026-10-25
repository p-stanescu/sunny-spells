import { style } from '@vanilla-extract/css';

export const label = style({
  // Structure
  position: 'absolute',
  width: '0.0625rem',
  height: '0.0625rem',
  margin: '-0.0625rem',
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',

  // Skin
  border: 0,
});

export const input = style({
  // Structure
  width: '100%',
  minHeight: '3rem',
  padding: 'clamp(0.75rem, 2vw, 1rem) clamp(1rem, 2.5vw, 1.25rem)',

  // Skin
  border: '0.0625rem solid #757E7147',
  borderRadius: '1.75rem',
  backgroundColor: '#FFFEFA',
  boxShadow: '0 0.125rem 0.25rem #243C320A, 0 0.65rem 1.5rem #243C3214',

  color: '#243C32',
  fontSize: 'clamp(1rem, 0.375rem + 2.5vw, 2.25rem)',
  lineHeight: 1.3,

  selectors: {
    '&:focus-visible': {
      // Skin
      outline: '0.1875rem solid #476756',
      outlineOffset: '0.1875rem',
    },
  },
});
