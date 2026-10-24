import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const navigationLink = style({
  // Structure
  display: 'grid',
  gridTemplateRows: '4.8rem auto',
  justifyItems: 'center',
  alignItems: 'end',
  gap: '0.5rem',
  padding: '0.75rem 0.5rem',

  // Skin
  color: '#68736D',
  textDecoration: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      gridTemplateRows: '2rem auto',
      gap: '0.25rem',
      padding: '0.5rem 0.25rem',
      minHeight: '4.5rem',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      gridTemplateRows: '1fr',
      alignItems: 'center',
    },
  },
});

export const activeNavigationLink = style({
  color: '#243C32',
});
