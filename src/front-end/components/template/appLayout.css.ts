import { style } from '@vanilla-extract/css';

import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
} from '../../global-styles/mediaQueries.ts';
import { navigation as navigationAppearance } from '../molecules/navigation-bar/navigationBar.css.ts';

import { bottomNavigationSpace, pageHeight } from './appLayoutVariables.css.ts';

export const layout = style({
  minHeight: '100dvh',
  backgroundColor: '#F6F8EF',
});

export const content = style({
  vars: {
    [bottomNavigationSpace]: '9rem',
    [pageHeight]: `calc(100dvh - ${bottomNavigationSpace})`,
  },
  minWidth: 0,
  paddingBottom: bottomNavigationSpace,

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      vars: {
        [bottomNavigationSpace]: 'calc(5rem + env(safe-area-inset-bottom))',
      },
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
