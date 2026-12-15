import { style } from '@vanilla-extract/css';

import { SIDEBAR_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const appPageLayout = style({
  position: 'fixed',
  inset: 0,
  display: 'grid',
  gridTemplateRows: '1fr auto',

  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      gridTemplateColumns: '1fr auto',
      gridTemplateRows: '100%',
    },
  },
});

export const appPageContainer = style({
  display: 'grid',
  overflowY: 'auto',

  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      // Keep content in the first column but let the home banner reach the right edge.
      gridColumn: '1 / -1',
      gridRow: 1,
      gridTemplateColumns: 'subgrid',
    },
  },
});
