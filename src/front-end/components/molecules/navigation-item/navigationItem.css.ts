import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const navigationItem = style({
  // Structure
  minWidth: 0,

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
});

export const navigationItemWithSeparator = style([
  navigationItem,
  {
    // Skin
    borderLeft: '0.0625rem solid #243C328B',
    '@media': {
      [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
        borderLeft: 'none',
        borderTop: '0.0625rem solid #243C328B',
      },
    },
  },
]);

export const navigationLink = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'min-content auto',
  justifyItems: 'center',
  alignItems: 'end',
  gap: '0.5rem',
  padding: '0.75rem 0.5rem',

  // Skin
  color: '#68736D',
  textDecoration: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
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
