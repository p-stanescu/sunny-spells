import { style } from '@vanilla-extract/css';

import { cornerRadius } from '../../../global-styles/global.css.ts';
import {
  MOBILE_LANDSCAPE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const navigationLink = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'min-content 1fr',
  placeItems: 'start center',
  gap: 'clamp(0.25rem, 1cqi, 0.5rem)',
  height: '100%',
  padding: '0.25rem 0',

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

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      gridTemplateRows: '1fr',
      placeItems: 'center',
    },
    [WIDE_MEDIA_QUERY]: {
      display: 'flex',
      flexDirection: 'row-reverse',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
});

export const iconSurface = style({
  // Structure
  display: 'grid',
  placeItems: 'center',
  width: 'clamp(4.5rem, 18cqi, 9rem)',
  padding: '0.25rem 0.75rem',

  // Skin
  borderRadius: '999rem',

  selectors: {
    '[aria-current="page"] &': {
      backgroundColor: '#DEE6D8',
    },
  },

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      width: '2.75rem',
      padding: '0.375rem',
    },
    [WIDE_MEDIA_QUERY]: { width: 'auto' },
  },
});
