import { style } from '@vanilla-extract/css';

import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/tools/mediaQueries.ts';

export const layout = style({
  minHeight: '100dvh',
  backgroundColor: '#F6F8EF',
});

export const content = style({
  minWidth: 0,
  paddingBottom: '9rem',

  '@media': {
    '(max-width: 600px)': {
      paddingBottom: 'calc(5rem + env(safe-area-inset-bottom))',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      paddingBottom: 0,
      paddingLeft: '4rem',
    },
  },
});
