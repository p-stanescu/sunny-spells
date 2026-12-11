import { createVar, style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const navigationBottomClearance = createVar();
export const navigationSideClearance = createVar();

export const layout = style({
  vars: {
    [navigationBottomClearance]:
      'calc(clamp(7rem, 25vw, 10rem) + env(safe-area-inset-bottom))',
    [navigationSideClearance]: '0px',
  },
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
      vars: {
        [navigationBottomClearance]: '0px',
        [navigationSideClearance]: '5rem',
      },
      gridTemplateColumns: '5rem 1fr',
      gridTemplateRows: '1fr',
      gridTemplateAreas: '"navigation content"',
    },
  },
});

export const content = style({
  // Structure
  gridArea: '1 / 1 / -1 / -1',
  zIndex: 0,
  minWidth: 0,
  minHeight: 0,
  overflowY: 'auto',
  scrollPaddingBottom: navigationBottomClearance,
  scrollPaddingLeft: navigationSideClearance,
  overscrollBehaviorY: 'contain',
  WebkitOverflowScrolling: 'touch',
});
