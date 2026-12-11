import { style } from '@vanilla-extract/css';
import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';
import {
  navigationBottomClearance,
  navigationSideClearance,
} from '../app-layout/appLayout.css.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'auto auto 1fr',
  minHeight: '100%',
  paddingBottom: navigationBottomClearance,
  paddingLeft: navigationSideClearance,

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      display: 'flex',
      flexDirection: 'column',
    },
  },
});
