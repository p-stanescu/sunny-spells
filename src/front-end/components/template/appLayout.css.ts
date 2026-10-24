import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../global-styles/mediaQueries.ts';
import { navigation as navigationAppearance } from '../molecules/navigation-bar/navigationBar.css.ts';

export const layout = style({
  minHeight: '100dvh',
  backgroundColor: '#F6F8EF',
});

export const content = style({
  minWidth: 0,
  paddingBottom: '9rem',

  '@media': {
    '(max-width: 600px)': {
      paddingBottom: 'calc(5rem + env(safe-area-inset-bottom))',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      paddingBottom: 0,
      paddingLeft: '4rem',
    },
  },
});

export const navigation = style([
  navigationAppearance,
  {
    position: 'fixed',
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 10,

    '@media': {
      [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
        top: 0,
        right: 'auto',
      },
    },
  },
]);
