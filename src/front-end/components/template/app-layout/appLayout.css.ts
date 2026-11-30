import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gridTemplateRows: '1fr auto',
  gridTemplateAreas: '"content" "navigation"',
  height: '100dvh',
  overflow: 'hidden',

  // Skin
  backgroundColor: '#F6F8EF',

  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      gridTemplateColumns: '4rem 1fr',
      gridTemplateRows: '1fr',
      gridTemplateAreas: '"navigation content"',
    },
  },
});

export const content = style({
  // Structure
  gridArea: 'content',
  zIndex: 0,
  minWidth: 0,
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  WebkitOverflowScrolling: 'touch',
});
