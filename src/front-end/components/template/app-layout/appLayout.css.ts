import { style } from '@vanilla-extract/css';

import { SIDEBAR_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const pageLayout = style({
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gridTemplateRows: '1fr',
  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr) auto',
    },
  },
});

export const pageScroll = style({
  height: '100vh',
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  scrollPaddingBottom: '10rem',
  '@media': {
    [SIDEBAR_MEDIA_QUERY]: { scrollPaddingBottom: 0 },
  },
});
