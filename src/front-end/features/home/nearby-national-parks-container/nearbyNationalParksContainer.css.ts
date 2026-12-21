import { style } from '@vanilla-extract/css';

import { WIDE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  maxWidth: '62.8rem',
  paddingInline: '1.5rem',
  '@media': {
    [WIDE_MEDIA_QUERY]: { maxWidth: 'none', paddingInline: '3.5rem' },
  },
});
