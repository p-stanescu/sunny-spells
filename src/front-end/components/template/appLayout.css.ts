import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../global-styles/mediaQueries.ts';
import { navigation as navigationAppearance } from '../molecules/navigation-bar/navigationBar.css.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: 'minmax(0, 1fr) auto',
  gridTemplateAreas: '"content" "navigation"',
  height: '100dvh',
  overflow: 'hidden',

  // Skin
  backgroundColor: '#F6F8EF',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      gridTemplateColumns: '4rem minmax(0, 1fr)',
      gridTemplateRows: 'minmax(0, 1fr)',
      gridTemplateAreas: '"navigation content"',
    },
  },
});

export const content = style({
  // Structure
  gridArea: 'content',
  minWidth: 0,
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  WebkitOverflowScrolling: 'touch',
});

export const navigation = style([
  navigationAppearance,
  {
    gridArea: 'navigation',
    minWidth: 0,
    minHeight: 0,
    zIndex: 10,
  },
]);
