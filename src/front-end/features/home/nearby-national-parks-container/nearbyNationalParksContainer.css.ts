import { style } from '@vanilla-extract/css';

import { TABLET_LANDSCAPE } from '../../../global-styles/mediaQueries.ts';

export const nearbyNationalParksContainer = style({
  display: 'grid',
  maxWidth: '62.8rem',
  paddingInline: '1.5rem',
  '@media': {
    [TABLET_LANDSCAPE]: { maxWidth: 'none', paddingInline: '3.5rem' },
  },
});
