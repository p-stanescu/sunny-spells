import { style } from '@vanilla-extract/css';

import { SIDEBAR_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  height: '100dvh',
  containerType: 'inline-size',
  overflowY: 'auto',
  scrollPaddingBottom: '10rem',
  overscrollBehaviorY: 'contain',
  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) auto',
      scrollPaddingBottom: 0,
    },
  },
});
