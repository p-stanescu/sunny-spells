import { style } from '@vanilla-extract/css';
import {
  MOBILE_MEDIA_QUERY,
  MOBILE_LANDSCAPE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'auto auto 1fr',
  flex: '1 0 auto',
  minWidth: 0,

  '@media': {
    [MOBILE_MEDIA_QUERY]: {
      display: 'flex',
      flexDirection: 'column',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      flex: 1,
    },
    [WIDE_MEDIA_QUERY]: {
      gridTemplateAreas: '"intro banner" "parks parks"',
      gridTemplateColumns: '3fr 2fr',
      gridTemplateRows: 'auto 1fr',
      gap: '1.5rem',
      width: 'calc(100% - 4rem)',
      maxWidth: '80rem',
      marginInline: 'auto',
      paddingTop: '1.5rem',
      paddingBottom: '1rem',
    },
  },
});
