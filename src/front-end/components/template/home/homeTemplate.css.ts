import { style } from '@vanilla-extract/css';
import { WIDE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  flex: '1 0 auto',

  '@media': {
    [WIDE_MEDIA_QUERY]: {
      rowGap: '1.5rem',
      paddingBottom: '1rem',
    },
  },
});
