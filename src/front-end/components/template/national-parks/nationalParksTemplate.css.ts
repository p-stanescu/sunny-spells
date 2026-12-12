import { style } from '@vanilla-extract/css';
import {
  MOBILE_LANDSCAPE_MEDIA_QUERY,
  TABLET_PORTRAIT_MEDIA_QUERY,
  WIDE_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const layout = style({
  // Structure
  flexShrink: 0,
  width: 'calc(100% - 2rem)',
  maxWidth: '64rem',
  marginInline: 'auto',
  paddingTop: 'clamp(2rem, 6vw, 4rem)',
  paddingBottom: '1.5rem',
  '@media': {
    [TABLET_PORTRAIT_MEDIA_QUERY]: {
      width: 'calc(100% - 4rem)',
      maxWidth: '60rem',
    },
    [WIDE_MEDIA_QUERY]: {
      width: 'calc(100% - 4rem)',
      maxWidth: '80rem',
      paddingTop: 'clamp(2rem, 4vw, 4rem)',
    },
    [MOBILE_LANDSCAPE_MEDIA_QUERY]: {
      paddingBottom: '3rem',
      flex: 1,
      minWidth: 0,
      marginInline: '1rem',
    },
  },
});
