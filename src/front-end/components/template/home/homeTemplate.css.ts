import { style } from '@vanilla-extract/css';
import { MOBILE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'auto auto 1fr',
  minHeight: '100%',

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      display: 'flex',
      flexDirection: 'column',
    },
  },
});
