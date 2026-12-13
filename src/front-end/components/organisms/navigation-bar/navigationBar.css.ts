import { style } from '@vanilla-extract/css';

import { cornerRadius } from '../../../global-styles/global.css.ts';
import {
  LARGE_SIDEBAR_MEDIA_QUERY,
  SIDEBAR_MEDIA_QUERY,
} from '../../../global-styles/mediaQueries.ts';

export const navbar = style({
  // Structure
  display: 'flex',
  zIndex: 1,
  margin: '0 3% max(1rem, env(safe-area-inset-bottom))',
  padding: '0.25rem',

  // Skin
  viewTransitionName: 'navigation',
  backgroundColor: '#FDFDF8',
  border: '0.0625rem solid #DDE1D6',
  borderRadius: cornerRadius,

  '@media': {
    [SIDEBAR_MEDIA_QUERY]: {
      gridColumn: 2,
      gridRow: 1,
      alignSelf: 'center',
      flexDirection: 'column',
      width: '3.5rem',
      height: '16rem',
      margin: '0 0.5rem',
    },
    [LARGE_SIDEBAR_MEDIA_QUERY]: {
      width: '6.5rem',
      // Keep the normal height above the keyboard, but let enlarged text use the available space.
      height: 'clamp(384px, 100svh - 2rem, 24rem)',
      marginInline: '1rem',
    },
  },
});
