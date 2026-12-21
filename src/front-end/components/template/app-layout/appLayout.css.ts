import { style } from '@vanilla-extract/css';

import {
  MOBILE_LANDSCAPE,
  TABLET_LANDSCAPE,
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
  containerType: 'inline-size',
  overflowY: 'auto',
  paddingBottom: 'calc(6.5rem + env(safe-area-inset-bottom))',
  '@media': {
    [`${MOBILE_LANDSCAPE}, ${TABLET_LANDSCAPE}`]: {
      gridTemplateColumns: '1fr 4.5rem',
      paddingBottom: 0,
    },
    [TABLET_LANDSCAPE]: {
      gridTemplateColumns: '1fr 8.5rem',
      // Only this layout lets the carousel check both width and height for three cards.
      containerType: 'size',
    },
  },
});
