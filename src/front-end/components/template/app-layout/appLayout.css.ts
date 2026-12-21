import { style } from '@vanilla-extract/css';

import {
  LARGE_NAVBAR_MEDIA_QUERY,
  NAVBAR_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const appPageLayout = style({
  position: 'fixed',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
});

export const appPageContainer = style({
  flex: 1,
  display: 'grid',
  overflowY: 'auto',
  paddingBottom: 'calc(6.5rem + env(safe-area-inset-bottom))',
  '@media': {
    [NAVBAR_MEDIA_QUERY]: {
      gridTemplateColumns: '1fr 4.5rem',
      paddingBottom: 0,
    },
    [LARGE_NAVBAR_MEDIA_QUERY]: { gridTemplateColumns: '1fr 8.5rem' },
  },
});
