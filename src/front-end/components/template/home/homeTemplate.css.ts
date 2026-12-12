import { style } from '@vanilla-extract/css';
import {
  HOME_BANNER_MEDIA_QUERY,
  MOBILE_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

// Centre the cards in an 80rem column with at least 2rem on either side.
const gutter = 'max(2rem, 50% - 40rem)';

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
    [HOME_BANNER_MEDIA_QUERY]: {
      gridTemplateAreas: '"intro banner" "parks parks"',
      gridTemplateColumns: '3fr 2fr',
      gridTemplateRows: 'auto 1fr',
    },
    [WIDE_MEDIA_QUERY]: {
      gridTemplateAreas: '". intro banner banner" ". parks parks ."',
      gridTemplateColumns: `${gutter} 3fr 2fr ${gutter}`,
      rowGap: '1.5rem',
      paddingBottom: '1rem',
    },
  },
});
