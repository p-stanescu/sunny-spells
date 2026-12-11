import { style } from '@vanilla-extract/css';
import { MOBILE_LANDSCAPE_MEDIA_QUERY } from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  display: 'grid',
  flexShrink: 0,
  gap: '1.5rem',
  width: 'calc(100% - 2rem)',
  maxWidth: '64rem',
  marginInline: 'auto',
  paddingTop: 'clamp(2rem, 6vw, 4rem)',
  paddingBottom: '1.5rem',
  '@media': {
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      paddingBottom: '3rem',
      flex: 1,
      minWidth: 0,
      marginInline: '1rem',
    },
  },
});
