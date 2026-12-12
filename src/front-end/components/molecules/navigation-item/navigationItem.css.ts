import { style } from '@vanilla-extract/css';

import { cornerRadius, pillRadius } from '../../../global-styles/global.css.ts';

export const navigationLink = style({
  // Structure
  containerType: 'inline-size',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'clamp(0.25rem, 1vw, 0.5rem)',
  paddingBlock: '0.25rem',
  height: '100%',

  // Skin
  color: '#68736D',
  textDecoration: 'none',
  borderRadius: cornerRadius,
  selectors: {
    '&[aria-current="page"]': {
      color: '#243C32',
    },
    '&:focus-visible': {
      outline: '0.1875rem solid currentColor',
      outlineOffset: '0.125rem',
    },
  },
});

export const iconSurface = style({
  display: 'grid',
  placeItems: 'center',
  width: 'clamp(4.5rem, 17vw, 9rem)',
  padding: '0.25rem 0.75rem',
  '@container': {
    '(max-width: 7rem)': {
      width: 'auto',
      padding: 'clamp(0.25rem, 1vw, 0.375rem)',
    },
  },
  borderRadius: pillRadius,
  selectors: {
    '[aria-current="page"] &': {
      backgroundColor: '#DEE6D8',
    },
  },
});
