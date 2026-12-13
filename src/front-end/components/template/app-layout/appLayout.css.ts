import { style } from '@vanilla-extract/css';

import { SIDEBAR_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const appPageLayout = style({
  display: 'grid',
  gridTemplateRows: '1fr',
  height: '100vh',
  overflowY: 'auto',
  scrollPaddingBottom: '10rem',

  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      gridTemplateColumns: '1fr auto',
      scrollPaddingBottom: 0,
    },
  },
});

export const appPageContainer = style({
  display: 'grid',
});
