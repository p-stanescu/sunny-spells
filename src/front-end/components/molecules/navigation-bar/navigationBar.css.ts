import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const navigation = style({
  // Skin
  backgroundColor: '#FFFFFF',
  boxShadow: '0 -0.125rem 0.75rem #37413C1F',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      boxShadow: '0.125rem 0 0.75rem #37413C1F',
    },
  },
});

export const navigationList = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  margin: 0,
  padding: '1.25rem 0 max(1.25rem, env(safe-area-inset-bottom))',

  // Skin
  listStyle: 'none',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      padding: '0.25rem 0 calc(0.25rem + env(safe-area-inset-bottom))',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      height: '100%',
      gridTemplateColumns: '1fr',
      gridTemplateRows: 'repeat(3, 1fr)',
      padding: '0.5rem 0.5rem 0.5rem max(0.5rem, env(safe-area-inset-left))',
    },
  },
});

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

  // Skin: separators belong between neighbouring navigation items.
  selectors: {
    '&:not(:first-child)': {
      borderLeft: '0.0625rem solid #243C328B',
      '@media': {
        [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
          borderLeft: 'none',
          borderTop: '0.0625rem solid #243C328B',
        },
      },
    },
  },
});
