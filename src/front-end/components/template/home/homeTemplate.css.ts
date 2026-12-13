import { style } from '@vanilla-extract/css';
import { WIDE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const homePageLayout = style({
  display: 'grid',
  // The introduction fits its content and the parks fill the remaining height.
  gridTemplateRows: 'max-content 1fr',

  '@media': {
    [WIDE_MEDIA_QUERY]: {
      rowGap: '1.5rem',
      paddingBottom: '1rem',
    },
  },
});
