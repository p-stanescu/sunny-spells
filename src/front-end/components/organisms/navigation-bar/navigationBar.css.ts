import { style } from '@vanilla-extract/css';

import { cornerRadius } from '../../../global-styles/global.css.ts';
import {
  LARGE_SIDEBAR_MEDIA_QUERY,
  SIDEBAR_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const navbar = style({
  // Structure
  position: 'sticky',
  bottom: 'max(1rem, env(safe-area-inset-bottom))',
  flexShrink: 0,
  zIndex: 1,
  viewTransitionName: 'navigation',
  width: 'min(48rem, calc(100% - 1.5rem))',
  margin: 'auto auto max(1rem, env(safe-area-inset-bottom))',

  // Skin
  backgroundColor: '#FDFDF8',
  border: '0.0625rem solid #DDE1D6',
  borderRadius: cornerRadius,

  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      gridColumn: 2,
      alignSelf: 'start',
      width: '3.5rem',
      height: '16rem',
      top: 'max(1rem, 50dvh - 8rem)',
      bottom: 'auto',
      margin: '0 0.5rem',
    },
    [LARGE_SIDEBAR_MEDIA_QUERY]: {
      width: '6.5rem',
      // Keep the normal height above the keyboard, but let enlarged text use the available space.
      height: 'clamp(384px, 100svh - 2rem, 24rem)',
      top: 'max(1rem, 50dvh - 12rem)',
      marginInline: '1rem',
    },
  },
});

export const navigationList = style({
  // Structure
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  margin: 0,
  padding: 'clamp(0.25rem, 0.7vw, 0.375rem) 0.25rem',

  // Skin
  listStyle: 'none',

  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      height: '100%',
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateRows: 'repeat(3, 1fr)',
    },
  },
});
