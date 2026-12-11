import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  height: '100dvh',
  overflow: 'hidden',

  // Skin
  backgroundColor: '#F6F8EF',
});

export const content = style({
  // Structure
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  minWidth: 0,
  minHeight: 0,
  overflowY: 'auto',
  scrollPaddingBottom: '10rem',
  overscrollBehaviorY: 'contain',
  WebkitOverflowScrolling: 'touch',
  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      scrollPaddingBottom: 0,
      scrollPaddingLeft: '5rem',
    },
  },
});
